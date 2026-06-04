import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../database/prisma.service';
import { OtpService } from './otp.service';
import * as argon2 from 'argon2';
import { User, UserRole } from '@prisma/client';
import { InvalidTokenException } from '../../common/exceptions/auth.exceptions';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly otpService: OtpService,
  ) {}

  async sendOtp(phone: string): Promise<{ message: string; devOtp?: string }> {
    const otp = await this.otpService.generateAndSendOtp(phone);
    return {
      message: 'OTP sent successfully',
      devOtp: process.env.NODE_ENV !== 'production' ? otp : undefined,
    };
  }

  async verifyOtpAndLogin(phone: string, otp: string) {
    await this.otpService.verifyOtp(phone, otp);

    let user = await this.prisma.user.findUnique({ where: { phone } });

    if (!user) {
      user = await this.prisma.user.create({
        data: {
          phone,
          is_phone_verified: true,
        },
      });
    } else {
      user = await this.prisma.user.update({
        where: { id: user.id },
        data: { last_login_at: new Date() },
      });
    }

    return this.generateTokens(user);
  }

  async refreshTokens(refreshToken: string) {
    try {
      const payload = this.jwtService.verify(refreshToken, {
        secret: this.configService.get<string>('app.jwtRefreshSecret'),
      });

      const user = await this.prisma.user.findUnique({ where: { id: payload.sub } });
      if (!user) throw new InvalidTokenException();

      // Find token in DB and verify hash
      const savedTokens = await this.prisma.refreshToken.findMany({
        where: { user_id: user.id, revoked_at: null, expires_at: { gt: new Date() } },
      });

      let isValidToken = false;
      let matchedTokenId: string | null = null;

      for (const tokenRecord of savedTokens) {
        if (await argon2.verify(tokenRecord.token_hash, refreshToken)) {
          isValidToken = true;
          matchedTokenId = tokenRecord.id;
          break;
        }
      }

      if (!isValidToken) {
        throw new InvalidTokenException();
      }

      // Revoke the old refresh token
      await this.prisma.refreshToken.update({
        where: { id: matchedTokenId },
        data: { revoked_at: new Date() },
      });

      return this.generateTokens(user);
    } catch (e) {
      throw new InvalidTokenException();
    }
  }

  async logout(userId: string) {
    // Revoke all active refresh tokens for the user
    await this.prisma.refreshToken.updateMany({
      where: { user_id: userId, revoked_at: null },
      data: { revoked_at: new Date() },
    });
  }

  private async generateTokens(user: User) {
    const payload = { sub: user.id, phone: user.phone, role: user.role };

    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(payload, {
        secret: this.configService.get<string>('app.jwtSecret'),
        expiresIn: this.configService.get<string>('app.jwtExpiresIn'),
      }),
      this.jwtService.signAsync(payload, {
        secret: this.configService.get<string>('app.jwtRefreshSecret'),
        expiresIn: this.configService.get<string>('app.jwtRefreshExpiresIn'),
      }),
    ]);

    const tokenHash = await argon2.hash(refreshToken);

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 30); // 30 days expiry

    await this.prisma.refreshToken.create({
      data: {
        user_id: user.id,
        token_hash: tokenHash,
        expires_at: expiresAt,
      },
    });

    return {
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        phone: user.phone,
        role: user.role,
      },
    };
  }
}
