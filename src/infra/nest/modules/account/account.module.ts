import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { ConnectAccountUseCase } from '../../../../app/usecases/connect-account.usecase';
import { ListAccountsUseCase } from '../../../../app/usecases/list-accounts.usecase';
import { RefreshTokensUseCase } from '../../../../app/usecases/refresh-tokens.usecase';
import { INJECTION_TOKENS } from '../../../../domain/injection-tokens';
import { AccountController } from '../../../../presentation/handlers/account.handler';
import { CronController } from '../../../../presentation/handlers/cron.handler';
import { AccountRepository } from '../../../mongodb/repositories/account.repository';
import {
  ACCOUNT_COLLECTION_NAME,
  AccountModel,
  AccountSchema,
} from '../../../mongodb/schemas/account.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: AccountModel.name,
        schema: AccountSchema,
        collection: ACCOUNT_COLLECTION_NAME,
      },
    ]),
  ],
  providers: [
    { provide: INJECTION_TOKENS.accountRepository, useClass: AccountRepository },
    { provide: INJECTION_TOKENS.connectAccountUseCase, useClass: ConnectAccountUseCase },
    { provide: INJECTION_TOKENS.listAccountsUseCase, useClass: ListAccountsUseCase },
    { provide: INJECTION_TOKENS.refreshTokensUseCase, useClass: RefreshTokensUseCase },
  ],
  exports: [INJECTION_TOKENS.accountRepository],
  controllers: [AccountController, CronController],
})
export class AccountModule {}
