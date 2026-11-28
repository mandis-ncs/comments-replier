export interface IProcessCommentUseCaseRequest {
    igUserId: string;
    commentId: string;
    text: string;
    mediaId?: string | undefined;
    authorId?: string | undefined;
    authorUsername?: string | undefined;
}

export interface IProcessCommentUseCase {
    execute(params: IProcessCommentUseCaseRequest): Promise<void>;
}
