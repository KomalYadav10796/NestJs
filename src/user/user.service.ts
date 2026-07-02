import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './schemas/user.schema';
import { Model } from 'mongoose';

@Injectable()
export class UserService {
    constructor(@InjectModel(User.name) private userModel: Model<User>) {}

    async createUser(data : Partial<User>) : Promise<User> {
        const newUser = new this.userModel(data);
        return await newUser.save();
    }

    async getUsers() : Promise<User[]> {
        return await this.userModel.find().exec();
    }
    
    
}
