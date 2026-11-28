import { Inject, Injectable, Logger } from '@nestjs/common';

import type { Account } from '../../domain/entities/account/account.entity';
import { UnprocessableError } from '../../domain/errors/domain.errors';
import { INJECTION_TOKENS } from '../../domain/injection-tokens';
import type { IAccountRepository } from '../../domain/interfaces/repositories/account.repository';
import type { IMetaGateway } from '../../domain/interfaces/services/meta.service';
import type { IRefreshTokensResult, IRefreshTokensUseCase } from '../../domain/interfaces/usecases/refresh-tokens.usecase';
import { calculateTokenExpiration } from '../../domain/services/token-expiration';

const REFRESH_WINDOW_DAYS = 15;

@Injectable()
export class RefreshTokensUseCase implements IRefreshTokensUseCase {
    private readonly logger = new Logger(RefreshTokensUseCase.name);

    constructor(
        @Inject(INJECTION_TOKENS.metaGateway)
        private readonly metaGateway: IMetaGateway,
        @Inject(INJECTION_TOKENS.accountRepository)
        private readonly accountRepository: IAccountRepository,
    ) { }

    async execute(): Promise<IRefreshTokensResult> {
        const threshold = new Date();
        threshold.setDate(threshold.getDate() + REFRESH_WINDOW_DAYS);

        const accounts = await this.accountRepository.findExpiringBefore(threshold);
        const result: IRefreshTokensResult = { refreshed: [], failed: [], needsReconnect: [] };

        for (const account of accounts) {
            try {
                const expiresAt = await this.refresh(account);
                const bucket = expiresAt < threshold ? result.needsReconnect : result.refreshed;
                bucket.push(account.igUsername);
            } catch (error) {
                this.logger.error(`Failed to refresh @${account.igUsername}: ${(error as Error).message}`);
                result.failed.push(account.igUsername);
            }
        }

        return result;
    }

    private async refresh(account: Account): Promise<Date> {
        const userToken = await this.metaGateway.getLongLivedToken(account.userAccessToken);
        const pages = await this.metaGateway.listPagesWithInstagram(userToken.accessToken);

        const page = pages.find(candidate => candidate.id === account.fbPageId);
        if (!page) {
            throw new UnprocessableError('The connected Facebook Page is no longer accessible');
        }

        const tokenExpiresAt = calculateTokenExpiration(userToken.expiresInSeconds);

        await this.accountRepository.updateTokens(account.igUserId, {
            accessToken: page.access_token,
            userAccessToken: userToken.accessToken,
            tokenExpiresAt,
        });

        return tokenExpiresAt;
    }
}
