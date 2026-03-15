import { ConfigService } from '@nestjs/config';
export declare class AppModule {
    private config;
    constructor(config: ConfigService);
    configure(consumer: any): void;
}
