import { Schema, model } from 'mongoose';

import type { IAccount } from '../../domain/entities/account/account.entity';

export const ACCOUNT_COLLECTION_NAME = 'accounts';

export type AccountModelProps = Omit<IAccount, 'id' | 'createdAt' | 'updatedAt'>;

export const AccountSchema = new Schema<AccountModelProps>(
  {
    ownerName: { type: String, required: true },
    fbUserId: { type: String, required: true },
    fbPageId: { type: String, required: true },
    igUserId: { type: String, required: true },
    igUsername: { type: String, required: true },
    accessToken: { type: String, required: true },
    tokenExpiresAt: { type: Date, required: true },
  },
  { timestamps: true, collection: ACCOUNT_COLLECTION_NAME },
);

AccountSchema.index({ igUserId: 1 }, { unique: true });

export const AccountModel = model<AccountModelProps>('Account', AccountSchema);
