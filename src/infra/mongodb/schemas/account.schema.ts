import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

import type { IAccount } from '../../../domain/entities/account/account.entity';

export const ACCOUNT_COLLECTION_NAME = 'accounts';

@Schema({
  timestamps: true,
})
export class AccountModel implements Omit<IAccount, 'id' | 'createdAt' | 'updatedAt'> {
  @Prop({ required: true })
  ownerName: string;

  @Prop({ required: true })
  fbUserId: string;

  @Prop({ required: true })
  fbPageId: string;

  @Prop({ required: true })
  igUserId: string;

  @Prop({ required: true })
  igUsername: string;

  @Prop({ required: true })
  accessToken: string;

  @Prop({ required: true })
  userAccessToken: string;

  @Prop({ required: true })
  tokenExpiresAt: Date;
}

export const AccountSchema = SchemaFactory.createForClass(AccountModel);

AccountSchema.index({ igUserId: 1 }, { unique: true });
