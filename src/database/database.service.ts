import { Injectable, OnModuleInit, OnModuleDestroy, OnApplicationBootstrap, OnApplicationShutdown } from '@nestjs/common';

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy, OnApplicationBootstrap, OnApplicationShutdown {
    private isConnected = false;
    private connectionPool: any[] = [];

    // Called once the module has been initialized
    onModuleInit() {
        console.log('DatabaseService: Module initialized');
        this.initializeConnection();
    }

    // Called once the application has fully started
    onApplicationBootstrap() {
        console.log('DatabaseService: Application bootstrap completed');
        this.isConnected = true;
        this.warmUpConnections();
    }

    // Called before the module is destroyed
    onModuleDestroy() {
        console.log('DatabaseService: Module is being destroyed');
        this.closeConnections();
    }

    // Called before the application shuts down
    onApplicationShutdown(signal?: string) {
        console.log(`DatabaseService: Application shutting down with signal: ${signal}`);
        this.cleanup();
    }

    private initializeConnection() {
        console.log('Initializing database connection...');
        // Simulate connection initialization
        this.connectionPool = [];
    }

    private warmUpConnections() {
        console.log('Warming up connection pool...');
        // Simulate warming up connections
        for (let i = 0; i < 5; i++) {
            this.connectionPool.push({ id: i, status: 'ready' });
        }
    }

    private closeConnections() {
        console.log('Closing database connections...');
        this.connectionPool.forEach(conn => {
            conn.status = 'closed';
        });
    }

    private cleanup() {
        console.log('Performing final cleanup...');
        this.connectionPool = [];
        this.isConnected = false;
    }

    getConnectionStatus() {
        return {
            isConnected: this.isConnected,
            poolSize: this.connectionPool.length
        };
    }
}
