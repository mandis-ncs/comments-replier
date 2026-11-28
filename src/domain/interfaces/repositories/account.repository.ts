import type { Account, IAccount } from '../../entities/account/account.entity';

export type IAccountData = Omit<IAccount, 'id' | 'createdAt' | 'updatedAt'>;

export type IAccountTokens = Pick<IAccountData, 'accessToken' | 'userAccessToken' | 'tokenExpiresAt'>;

export interface IAccountRepository {
    upsert(account: IAccountData): Promise<Account>;
    findAll(): Promise<Account[]>;
    findByIgUserId(igUserId: string): Promise<Account | null>;
    findExpiringBefore(date: Date): Promise<Account[]>;
    updateTokens(igUserId: string, tokens: IAccountTokens): Promise<void>;
}
