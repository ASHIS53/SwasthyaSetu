import { Injectable } from '@nestjs/common';
import { RedisService } from '../../redis/redis.service';
import { InvalidOtpException, TooManyRequestsException } from '../../common/exceptions/auth.exceptions';

@Injectable()
export class OtpService {
  constructor(private readonly redisService: RedisService) {}

  async generateAndSendOtp(phone: string): Promise<string> {
    const client = this.redisService.getClient();
    const rateLimitKey = `ratelimit:otp:${phone}`;
    const otpKey = `otp:${phone}`;

    // Rate Limiting Logic: Max 5 attempts per hour
    const attempts = await client.get(rateLimitKey);
    if (attempts && parseInt(attempts) >= 5) {
      throw new TooManyRequestsException();
    }

    // Generate 6-digit OTP (Hardcoded for dev/test phone 9999999999)
    const otp = phone === '9999999999' 
      ? '123456' 
      : Math.floor(100000 + Math.random() * 900000).toString();

    // Store OTP (5 mins) and update rate limit (1 hour window)
    const multi = client.multi();
    multi.setex(otpKey, 300, otp);
    if (!attempts) {
      multi.setex(rateLimitKey, 3600, 1);
    } else {
      multi.incr(rateLimitKey);
    }
    await multi.exec();

    // In Production: Integrate SMS provider here.
    // Development mode: returning OTP for testing.
    return otp;
  }

  async verifyOtp(phone: string, otp: string): Promise<boolean> {
    const client = this.redisService.getClient();
    const otpKey = `otp:${phone}`;

    const storedOtp = await client.get(otpKey);
    
    if (!storedOtp || storedOtp !== otp) {
      throw new InvalidOtpException();
    }

    // OTP used successfully, delete it
    await client.del(otpKey);
    return true;
  }
}
