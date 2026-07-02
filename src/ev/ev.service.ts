import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class EvService {
    constructor(private readonly configService : ConfigService){}

    getEv() {
        const databaseUrl = this.configService.get('DATABASE_URL');
        return {
            databaseUrl: databaseUrl || 'Environment variable DATABASE_URL not found',
            message: 'ConfigService is working',
            timestamp: new Date().toISOString()
        };
    }
}
