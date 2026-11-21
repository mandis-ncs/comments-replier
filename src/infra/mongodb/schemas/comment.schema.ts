import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

import type { IComment } from '../../../domain/entities/comment/comment.entity';

export const COMMENT_COLLECTION_NAME = 'comments';

/** TTL: the document is automatically deleted after 7 days. */
const COMMENT_TTL_SECONDS = 60 * 60 * 24 * 7;

@Schema({
  timestamps: { createdAt: true, updatedAt: false },
})
export class CommentModel implements Omit<IComment, 'id' | 'createdAt' | 'updatedAt'> {
  @Prop({ required: true })
  commentId: string;
}

export const CommentSchema = SchemaFactory.createForClass(CommentModel);

CommentSchema.index({ commentId: 1 }, { unique: true });
CommentSchema.index({ createdAt: 1 }, { expireAfterSeconds: COMMENT_TTL_SECONDS });
