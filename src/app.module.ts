import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductService } from './product/product.service';
import { ProductController } from './product/product.controller';
import { EmployeeService } from './employee/employee.service';
import { EmployeeController } from './employee/employee.controller';
import { StudentModule } from './student/student.module';
import { CustomerModule } from './customer/customer.module';
import { MynameController } from './myname/myname.controller';
import { UserRolesController } from './user-roles/user-roles.controller';
import { ExceptionController } from './exception/exception.controller';
import { LoggerMiddleware } from './middleware/logger/logger.middleware';
import { DatabaseService } from './database/database.service';
import { DatabaseController } from './database/database.controller';
import { ConfigModule } from '@nestjs/config';
import { EvService } from './ev/ev.service';
import { EvController } from './ev/ev.controller';
import { DbstudentModule } from './dbstudent/dbstudent.module';
import { MongooseModule } from '@nestjs/mongoose';
import { UserModule } from './user/user.module';
import { EmployeeInfoModule } from './employee-info/employee-info.module';
import { ProductModule } from './product/product.module';
import { ProductinfoModule } from './productinfo/productinfo.module';
import { LibraryModule } from './library/library.module';
import { ProjectModule } from './project/project.module';
import { AuthjwtModule } from './authjwt/authjwt.module';

@Module({
  imports: [StudentModule, CustomerModule, ConfigModule.forRoot({isGlobal: true}), DbstudentModule, MongooseModule.forRoot(process.env.MONGO_URL!), UserModule, EmployeeInfoModule, ProductModule, ProductinfoModule, LibraryModule, ProjectModule, AuthjwtModule],
  controllers: [AppController,  ProductController, EmployeeController, MynameController, UserRolesController, ExceptionController, DatabaseController, EvController],
  providers: [AppService, ProductService, EmployeeService, DatabaseService, EvService, ],
})

export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('*');
  }
}