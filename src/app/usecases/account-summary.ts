import type { Account } from '../../domain/entities/account/account.entity';
import type { IAccountSummary } from '../../domain/interfaces/usecases/list-accounts.usecase';

export const toAccountSummary = (account: Account): IAccountSummary => ({
    igUserId: account.igUserId,
    igUsername: account.igUsername,
    ownerName: account.ownerName,
    tokenExpiresAt: account.tokenExpiresAt,
});
