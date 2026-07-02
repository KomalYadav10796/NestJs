import { Module } from '@nestjs/common';
import { AuthjwtController } from './authjwt.controller';
import { AuthjwtService } from './authjwt.service';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthUser, UserSchema } from './user.schema';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './jwt.strategy';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: AuthUser.name, schema: UserSchema, collection: 'jwt_auth_users' }]),
    PassportModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'),
        signOptions: { expiresIn: '1h' },
      }),
    })
  ],
  controllers: [AuthjwtController],
  providers: [AuthjwtService, JwtStrategy]
})
export class AuthjwtModule {}
