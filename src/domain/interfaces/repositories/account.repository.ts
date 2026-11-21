import { Account } from "../../entities/account/account.entity"

export interface IAccountRepository {
    upsert(igUserId: string): Promise<Account>;
}
