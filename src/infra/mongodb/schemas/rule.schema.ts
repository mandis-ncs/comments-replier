import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

import type { IRule } from '../../../domain/entities/rule/rule.entity';

export const RULE_COLLECTION_NAME = 'rules';

@Schema({
  timestamps: true,
})
export class RuleModel implements Omit<IRule, 'id' | 'createdAt' | 'updatedAt'> {
  @Prop({ required: true })
  igUserId: string;

  @Prop({ type: String })
  mediaId?: string;

  @Prop({ required: true })
  keyword: string;

  @Prop({ type: [String], required: true })
  replyTemplates: string[];

  @Prop({ type: String })
  dmMessage?: string;

  @Prop({ required: true, default: true })
  isActive: boolean;
}

export const RuleSchema = SchemaFactory.createForClass(RuleModel);

RuleSchema.index({ igUserId: 1 });
