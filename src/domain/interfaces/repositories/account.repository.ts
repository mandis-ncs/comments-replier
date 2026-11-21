import { Account } from "../../entities/account/account.entity"

export interface IAccountData {
    igUserId: string,
    igUsername: string,
    ownerName: string,
    fbUserId: string,
    fbPageId: string,
    accessToken: string,
    tokenExpiresAt: Date
}

export interface IAccountRepository {
    upsert(account: IAccountData): Promise<Account>;
}
