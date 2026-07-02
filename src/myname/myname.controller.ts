import { Controller, Post, Body, UsePipes } from '@nestjs/common';
import { UppercasePipe } from '../common/pipes/uppercase/uppercase.pipe';

@Controller('myname')
export class MynameController {
    @Post('custom')
    getMyname(@Body('name', new UppercasePipe()) name: string) {
        return {Message : `Received name : ${name}`};
    }
}
