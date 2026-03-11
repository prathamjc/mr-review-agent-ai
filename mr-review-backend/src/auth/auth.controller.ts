import { Controller, Get, Req, Res, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import type { Request, Response } from 'express';
import { JwtService } from '@nestjs/jwt';

@Controller('auth')
export class AuthController {
  constructor(private jwtService: JwtService) {}

  @Get('github')
  @UseGuards(AuthGuard('github'))
  async githubLogin() {
    // Guards handling redirect
  }

  @Get('github/callback')
  @UseGuards(AuthGuard('github'))
  async githubCallback(@Req() req: Request, @Res() res: Response) {
    const user = (req as any).user;
    
    // Generate JWT token instead of sending the raw GitHub token
    const payload = { sub: user._id, username: user.username, email: user.email };
    const jwtToken = this.jwtService.sign(payload);

    res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:5173'}/auth/callback?token=${jwtToken}`);
  }

  @Get('logout')
  async logout(@Res() res: Response) {
    res.redirect(process.env.FRONTEND_URL || 'http://localhost:5173');
  }
}
