import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { ProcessCommentUseCase } from '../../../../app/usecases/process-comment.usecase';
import { INJECTION_TOKENS } from '../../../../domain/injection-tokens';
import { WebhookController } from '../../../../presentation/handlers/webhook.handler';
import { ProcessedCommentRepository } from '../../../mongodb/repositories/processed-comment.repository';
import {
  COMMENT_COLLECTION_NAME,
  CommentModel,
  CommentSchema,
} from '../../../mongodb/schemas/comment.schema';
import { AccountModule } from '../account/account.module';
import { RuleModule } from '../rule/rule.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: CommentModel.name, schema: CommentSchema, collection: COMMENT_COLLECTION_NAME },
    ]),
    AccountModule,
    RuleModule,
  ],
  providers: [
    { provide: INJECTION_TOKENS.processedCommentRepository, useClass: ProcessedCommentRepository },
    { provide: INJECTION_TOKENS.processCommentUseCase, useClass: ProcessCommentUseCase },
  ],
  controllers: [WebhookController],
})
export class WebhookModule {}
