import { Schema, model } from 'mongoose';

import type { IRule } from '../../domain/entities/rule/rule.entity';

export const RULE_COLLECTION_NAME = 'rules';

export type RuleModelProps = Omit<IRule, 'id' | 'createdAt' | 'updatedAt'>;

export const RuleSchema = new Schema<RuleModelProps>(
  {
    igUserId: { type: String, required: true },
    mediaId: { type: String },
    keyword: { type: String, required: true },
    replyTemplates: { type: [String], required: true },
    dmMessage: { type: String },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true, collection: RULE_COLLECTION_NAME },
);

RuleSchema.index({ igUserId: 1 });

export const RuleModel = model<RuleModelProps>('Rule', RuleSchema);
