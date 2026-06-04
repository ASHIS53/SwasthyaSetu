import { HttpException, HttpStatus } from '@nestjs/common';

export class InvalidOtpException extends HttpException {
  constructor() {
    super('Invalid or Expired OTP', HttpStatus.BAD_REQUEST);
  }
}

export class TooManyRequestsException extends HttpException {
  constructor() {
    super('Too many requests. Please try again later.', HttpStatus.TOO_MANY_REQUESTS);
  }
}

export class InvalidTokenException extends HttpException {
  constructor() {
    super('Invalid or Expired Token', HttpStatus.UNAUTHORIZED);
  }
}
