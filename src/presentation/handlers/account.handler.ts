import { Body, Controller, Get, Inject, Post, UseGuards } from '@nestjs/common';

import { INJECTION_TOKENS } from '../../domain/injection-tokens';
import type { IConnectAccountUseCase } from '../../domain/interfaces/usecases/connect-account.usecase';
import type { IListAccountsUseCase } from '../../domain/interfaces/usecases/list-accounts.usecase';
import { ApiKeyGuard } from '../guards/api-key.guard';

import { ConnectAccountRequestDto } from './dto/connect-account.dto';

@Controller('accounts')
@UseGuards(ApiKeyGuard)
export class AccountController {
    constructor(
        @Inject(INJECTION_TOKENS.connectAccountUseCase)
        private readonly connectAccountUseCase: IConnectAccountUseCase,
        @Inject(INJECTION_TOKENS.listAccountsUseCase)
        private readonly listAccountsUseCase: IListAccountsUseCase,
    ) { }

    @Get()
    listAccounts() {
        return this.listAccountsUseCase.execute();
    }

    @Post('connect')
    connectAccount(@Body() request: ConnectAccountRequestDto) {
        return this.connectAccountUseCase.execute(request);
    }
}
