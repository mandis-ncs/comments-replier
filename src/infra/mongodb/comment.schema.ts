import { Schema, model } from 'mongoose';

import type { IComment } from '../../domain/entities/comment/comment.entity';

export const COMMENT_COLLECTION_NAME = 'comments';

/** TTL: the document is automatically deleted after 7 days. */
const COMMENT_TTL_SECONDS = 60 * 60 * 24 * 7;

export type CommentModelProps = Omit<IComment, 'id' | 'createdAt' | 'updatedAt'>;

export const CommentSchema = new Schema<CommentModelProps>(
  {
    commentId: { type: String, required: true },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
    collection: COMMENT_COLLECTION_NAME,
  },
);

CommentSchema.index({ commentId: 1 }, { unique: true });
CommentSchema.index({ createdAt: 1 }, { expireAfterSeconds: COMMENT_TTL_SECONDS });

export const CommentModel = model<CommentModelProps>('Comment', CommentSchema);
