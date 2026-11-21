import { Global, Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';

import { IApplicationConfig } from '../../../../domain/interfaces/config/application-config.interface';

@Global()
@Module({
  imports: [
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService<IApplicationConfig, true>) => ({
        uri: configService.get('mongodb', { infer: true }).uri,
      }),
    }),
  ],
})
export class MongodbModule {}
