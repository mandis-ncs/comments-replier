import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { ConnectAccountUseCase } from '../../../../app/usecases/connect-account.usecase';
import { metaGateway } from '../../../meta/meta.service';
import { AccountRepository } from '../../../mongodb/repositories/account.repository';
import {
  ACCOUNT_COLLECTION_NAME,
  AccountModel,
  AccountSchema,
} from '../../../mongodb/schemas/account.schema';
import { AccountController } from '../../../../presentation/handlers/account.handler';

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
    {
      provide: 'IAccountRepository', // TODO Replace with injection tags
      useClass: AccountRepository,
    },
    {
      provide: 'IMetaGateway',
      useClass: metaGateway,
    },
    {
      provide: 'IConnectAccountUseCase',
      useClass: ConnectAccountUseCase,
    },
  ],
  exports: ['IAccountRepository', 'IConnectAccountUseCase'],
  controllers: [AccountController],
})
export class AccountModule {}
