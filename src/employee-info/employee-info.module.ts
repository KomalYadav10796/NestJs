import { Module } from '@nestjs/common';
import { EmployeeInfoService } from './employee-info.service';
import { EmployeeInfoController } from './employee-info.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { EmployeeInfo, EmployeeSchema } from './schemas/employee.schema';
import { Profile, ProfileSchema } from './schemas/profile.schema';

@Module({
  imports: [MongooseModule.forFeature([{ name: EmployeeInfo.name, schema: EmployeeSchema }, 
    { name: Profile.name, schema: ProfileSchema }])],
  providers: [EmployeeInfoService],
  controllers: [EmployeeInfoController]
})
export class EmployeeInfoModule {}
