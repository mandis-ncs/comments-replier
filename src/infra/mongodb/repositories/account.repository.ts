import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import type { HydratedDocument, Model } from 'mongoose';

import { Account } from '../../../domain/entities/account/account.entity';
import type {
    IAccountData,
    IAccountRepository,
    IAccountTokens,
} from '../../../domain/interfaces/repositories/account.repository';
import { AccountModel } from '../schemas/account.schema';

export type TAccountDocument = HydratedDocument<AccountModel>;

@Injectable()
export class AccountRepository implements IAccountRepository {
    constructor(
        @InjectModel(AccountModel.name)
        private readonly accountModel: Model<AccountModel>,
    ) { }

    async upsert(account: IAccountData): Promise<Account> {
        const document = await this.accountModel.findOneAndUpdate(
            { igUserId: account.igUserId },
            { $set: account },
            { upsert: true, returnDocument: 'after' },
        );

        return this.mapToEntity(document!);
    }

    async findAll(): Promise<Account[]> {
        const documents = await this.accountModel.find().sort({ ownerName: 1 });

        return documents.map(document => this.mapToEntity(document));
    }

    async findByIgUserId(igUserId: string): Promise<Account | null> {
        const document = await this.accountModel.findOne({ igUserId });

        return document ? this.mapToEntity(document) : null;
    }

    async findExpiringBefore(date: Date): Promise<Account[]> {
        const documents = await this.accountModel.find({ tokenExpiresAt: { $lt: date } });

        return documents.map(document => this.mapToEntity(document));
    }

    async updateTokens(igUserId: string, tokens: IAccountTokens): Promise<void> {
        await this.accountModel.updateOne({ igUserId }, { $set: tokens });
    }

    private mapToEntity(document: TAccountDocument): Account {
        const { _id, ...data } = document.toObject();

        return new Account({ ...data, id: _id.toString() });
    }
}
