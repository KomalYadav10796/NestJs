import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { AuthjwtService } from './authjwt.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('authjwt')
export class AuthjwtController {
    constructor(private readonly authjwtService: AuthjwtService) {}

    @Post('signup')
    async signUp(@Body() signUpDto: { email: string, password: string }) {
        return this.authjwtService.signUp(signUpDto.email, signUpDto.password);
    }

    @Post('signin')
    async signIn(@Body() signInDto: { email: string, password: string }) {
        return this.authjwtService.signIn(signInDto.email, signInDto.password);
    }
    
  @UseGuards(AuthGuard('jwt'))
    @Get('profile')
    async profile(@Req() req) {
        return req.user;
    }
}
