import { Inject, Injectable } from '@nestjs/common';

import type { IRule } from '../../domain/entities/rule/rule.entity';
import { NotFoundError } from '../../domain/errors/domain.errors';
import { INJECTION_TOKENS } from '../../domain/injection-tokens';
import type { IAccountRepository } from '../../domain/interfaces/repositories/account.repository';
import type { IRuleChanges, IRuleData, IRuleRepository } from '../../domain/interfaces/repositories/rule.repository';
import type { IManageRulesUseCase } from '../../domain/interfaces/usecases/manage-rules.usecase';

@Injectable()
export class ManageRulesUseCase implements IManageRulesUseCase {
    constructor(
        @Inject(INJECTION_TOKENS.ruleRepository)
        private readonly ruleRepository: IRuleRepository,
        @Inject(INJECTION_TOKENS.accountRepository)
        private readonly accountRepository: IAccountRepository,
    ) { }

    async list(igUserId: string): Promise<IRule[]> {
        const rules = await this.ruleRepository.findByAccount(igUserId);

        return rules.map(rule => rule.toObject());
    }

    async create(data: IRuleData): Promise<IRule> {
        const account = await this.accountRepository.findByIgUserId(data.igUserId);
        if (!account) {
            throw new NotFoundError('Account not found');
        }

        const rule = await this.ruleRepository.create(data);

        return rule.toObject();
    }

    async update(id: string, changes: IRuleChanges): Promise<IRule> {
        const rule = await this.ruleRepository.update(id, changes);
        if (!rule) {
            throw new NotFoundError('Rule not found');
        }

        return rule.toObject();
    }

    async remove(id: string): Promise<void> {
        const removed = await this.ruleRepository.delete(id);
        if (!removed) {
            throw new NotFoundError('Rule not found');
        }
    }
}
