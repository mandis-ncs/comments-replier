import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import type { Model } from 'mongoose';

import type { IProcessedCommentRepository } from '../../../domain/interfaces/repositories/processed-comment.repository';
import { CommentModel } from '../schemas/comment.schema';

const DUPLICATE_KEY_ERROR_CODE = 11000;

@Injectable()
export class ProcessedCommentRepository implements IProcessedCommentRepository {
    constructor(
        @InjectModel(CommentModel.name)
        private readonly commentModel: Model<CommentModel>,
    ) { }

    /** Relies on the unique index, so concurrent webhook deliveries cannot both succeed. */
    async register(commentId: string): Promise<boolean> {
        try {
            await this.commentModel.create({ commentId });

            return true;
        } catch (error) {
            if ((error as { code?: number }).code === DUPLICATE_KEY_ERROR_CODE) return false;

            throw error;
        }
    }
}
