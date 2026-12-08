import { Global, Logger, Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import type { Connection } from 'mongoose';

import { IApplicationConfig } from '../../../../domain/interfaces/config/application-config.interface';

const logger = new Logger('MongodbModule');

@Global()
@Module({
  imports: [
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService<IApplicationConfig, true>) => ({
        uri: configService.get('mongodb', { infer: true }).uri,
        lazyConnection: true,
        connectionFactory: (connection: Connection) => {
          connection.on('error', (error: Error) => logger.error(`MongoDB connection failed: ${error.message}`));
          return connection;
        },
      }),
    }),
  ],
})
export class MongodbModule {}
