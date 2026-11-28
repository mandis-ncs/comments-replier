import type { IAccount } from '../../entities/account/account.entity';

/** Public view of an account: never exposes access tokens. */
export type IAccountSummary = Pick<IAccount, 'igUserId' | 'igUsername' | 'ownerName' | 'tokenExpiresAt'>;

export interface IListAccountsUseCase {
    execute(): Promise<IAccountSummary[]>;
}
