import { HydratedDocument, Model } from "mongoose";
import { Account, IAccount } from "../../../domain/entities/account/account.entity";
import { IAccountData, IAccountRepository } from "../../../domain/interfaces/repositories/account.repository";
import { AccountModel } from "../schemas/account.schema";
import { InjectModel } from "@nestjs/mongoose";

export type TAccountDocument = HydratedDocument<AccountModel>;

export class AccountRepository implements IAccountRepository {
    constructor(
        @InjectModel(AccountModel.name)
        private readonly accountModel: Model<TAccountDocument>,
    ) { }

    async upsert(account: IAccountData): Promise<Account> {
        const createdAccount = await this.accountModel.findByIdAndUpdate(account.igUserId, account, { upsert: true });
        return this.mapToEntity(createdAccount);
    }

    private mapToEntity(data: TAccountDocument | null): Account | null {
        if (!data) return null;

        const { _id, ...rest } = data.toObject();

        return new Account({
            id: _id?.toString(),
            ...rest,
        } as unknown as IAccount);
    }
}
