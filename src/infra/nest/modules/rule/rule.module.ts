import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { ManageRulesUseCase } from '../../../../app/usecases/manage-rules.usecase';
import { INJECTION_TOKENS } from '../../../../domain/injection-tokens';
import { RuleController } from '../../../../presentation/handlers/rule.handler';
import { RuleRepository } from '../../../mongodb/repositories/rule.repository';
import {
  RULE_COLLECTION_NAME,
  RuleModel,
  RuleSchema,
} from '../../../mongodb/schemas/rule.schema';
import { AccountModule } from '../account/account.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: RuleModel.name, schema: RuleSchema, collection: RULE_COLLECTION_NAME },
    ]),
    AccountModule,
  ],
  providers: [
    { provide: INJECTION_TOKENS.ruleRepository, useClass: RuleRepository },
    { provide: INJECTION_TOKENS.manageRulesUseCase, useClass: ManageRulesUseCase },
  ],
  exports: [INJECTION_TOKENS.ruleRepository],
  controllers: [RuleController],
})
export class RuleModule {}
