import { Inject, Injectable } from '@nestjs/common';

import { INJECTION_TOKENS } from '../../domain/injection-tokens';
import type { IAccountRepository } from '../../domain/interfaces/repositories/account.repository';
import type { IAccountSummary, IListAccountsUseCase } from '../../domain/interfaces/usecases/list-accounts.usecase';

import { toAccountSummary } from './account-summary';

@Injectable()
export class ListAccountsUseCase implements IListAccountsUseCase {
    constructor(
        @Inject(INJECTION_TOKENS.accountRepository)
        private readonly accountRepository: IAccountRepository,
    ) { }

    async execute(): Promise<IAccountSummary[]> {
        const accounts = await this.accountRepository.findAll();

        return accounts.map(toAccountSummary);
    }
}
