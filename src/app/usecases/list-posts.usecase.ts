import { Inject, Injectable } from '@nestjs/common';

import { NotFoundError } from '../../domain/errors/domain.errors';
import { INJECTION_TOKENS } from '../../domain/injection-tokens';
import type { IAccountRepository } from '../../domain/interfaces/repositories/account.repository';
import type { IMetaGateway, IMetaMedia } from '../../domain/interfaces/services/meta.service';
import type { IListPostsUseCase } from '../../domain/interfaces/usecases/list-posts.usecase';

@Injectable()
export class ListPostsUseCase implements IListPostsUseCase {
    constructor(
        @Inject(INJECTION_TOKENS.metaGateway)
        private readonly metaGateway: IMetaGateway,
        @Inject(INJECTION_TOKENS.accountRepository)
        private readonly accountRepository: IAccountRepository,
    ) { }

    async execute(igUserId: string): Promise<IMetaMedia[]> {
        const account = await this.accountRepository.findByIgUserId(igUserId);
        if (!account) {
            throw new NotFoundError('Account not found');
        }

        return this.metaGateway.listMedia(account.igUserId, account.accessToken);
    }
}
