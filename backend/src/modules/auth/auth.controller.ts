import {
  Body,
  Controller,
  Get,
  Post,
  Req,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  @Post('login')
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  @Get('profile')
  profile(@Req() req: { user: { id: number; email: string; role: 'user' | 'admin' } }) {
    return this.authService.getProfile(req.user);
  }

  @Get('admin')
  adminOnly() {
    return {
      message: 'Welcome Admin. You have access to this route.',
    };
  }
}
