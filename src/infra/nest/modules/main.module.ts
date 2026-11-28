import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { configLoader } from '../../config/configLoader';

import { AccountModule } from './account/account.module';
import { MetaModule } from './global/meta.module';
import { MongodbModule } from './global/mongodb.module';
import { PostModule } from './post/post.module';
import { RuleModule } from './rule/rule.module';
import { WebhookModule } from './webhook/webhook.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configLoader],
    }),
    MongodbModule,
    MetaModule,
    AccountModule,
    PostModule,
    RuleModule,
    WebhookModule,
  ],
})
export class MainModule {}
