import { Inject, Injectable, Logger } from '@nestjs/common';

import { UnprocessableError } from '../../domain/errors/domain.errors';
import { INJECTION_TOKENS } from '../../domain/injection-tokens';
import type { IAccountRepository } from '../../domain/interfaces/repositories/account.repository';
import type { IMetaGateway } from '../../domain/interfaces/services/meta.service';
import type { IConnectAccountUseCase, IConnectAccountUseCaseRequest } from '../../domain/interfaces/usecases/connect-account.usecase';
import type { IAccountSummary } from '../../domain/interfaces/usecases/list-accounts.usecase';
import { calculateTokenExpiration } from '../../domain/services/token-expiration';

import { toAccountSummary } from './account-summary';

@Injectable()
export class ConnectAccountUseCase implements IConnectAccountUseCase {
    private readonly logger = new Logger(ConnectAccountUseCase.name);

    constructor(
        @Inject(INJECTION_TOKENS.metaGateway)
        private readonly metaGateway: IMetaGateway,
        @Inject(INJECTION_TOKENS.accountRepository)
        private readonly accountRepository: IAccountRepository,
    ) { }

    async execute(params: IConnectAccountUseCaseRequest): Promise<IAccountSummary> {
        const { shortLivedToken, ownerName } = params;

        const userToken = await this.metaGateway.getLongLivedToken(shortLivedToken);

        const user = await this.metaGateway.getUser(userToken.accessToken);

        const pages = await this.metaGateway.listPagesWithInstagram(userToken.accessToken);

        const page = pages.find(candidate => candidate.instagram_business_account);
        const igAccount = page?.instagram_business_account;
        if (!page || !igAccount) {
            throw new UnprocessableError(
                'No Facebook Page linked to a professional Instagram account was found',
            );
        }

        await this.metaGateway.subscribeToPage(page);

        const account = await this.accountRepository.upsert({
            igUserId: igAccount.id,
            igUsername: igAccount.username,
            ownerName: ownerName || user.name,
            fbUserId: user.id,
            fbPageId: page.id,
            accessToken: page.access_token,
            userAccessToken: userToken.accessToken,
            tokenExpiresAt: calculateTokenExpiration(userToken.expiresInSeconds),
        });

        this.logger.log(`Connected Instagram account @${account.igUsername}`);

        return toAccountSummary(account);
    }
}
