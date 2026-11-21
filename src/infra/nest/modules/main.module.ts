import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { configLoader } from '../../config/configLoader';

import { AccountModule } from './account/account.module';
import { MongodbModule } from './global/mongodb.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configLoader],
    }),
    MongodbModule,
    AccountModule,
  ],
})
export class MainModule {}
