import { Injectable, UnauthorizedException, ConflictException, InternalServerErrorException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import { AuthUser, UserDocument } from './user.schema';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthjwtService {
    constructor(
        @InjectModel(AuthUser.name) private userModel: Model<UserDocument>,
        private readonly jwtService: JwtService,
    ) {}

    async signUp(email: string, password: string) {
        try {
            // Check if user already exists
            const existingUser = await this.userModel.findOne({ email });
            if (existingUser) {
                throw new ConflictException('Email already exists');
            }

            const hashedPassword = await bcrypt.hash(password, 10);
            const user = new this.userModel({ email, password: hashedPassword });
            const savedUser = await user.save();
            
            // Return user without password
            const userObject = savedUser.toObject();
            const { password: _, ...result } = userObject;
            return result;
        } catch (error: any) {
            // Handle MongoDB duplicate key error
            if (error.code === 11000 || error.code === 11001) {
                throw new ConflictException('Email already exists');
            }
            // Re-throw if it's already a NestJS exception
            if (error instanceof ConflictException) {
                throw error;
            }
            // Log the error for debugging
            console.error('Signup error:', error);
            // For other errors, throw proper NestJS exception
            throw new InternalServerErrorException(error.message || 'Failed to create user');
        }
    }

    async signIn(email: string, password: string) {
        const user = await this.userModel.findOne({ email });
        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const payload = { sub: (user._id as any).toString(), email: user.email };
        return {
            access_token: this.jwtService.sign(payload),
        };
    }

}
