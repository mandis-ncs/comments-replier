export interface IProcessedCommentRepository {
    /** Returns false when the comment had already been registered. */
    register(commentId: string): Promise<boolean>;
}
