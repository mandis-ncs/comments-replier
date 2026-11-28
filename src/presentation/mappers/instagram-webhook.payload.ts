export interface IInstagramCommentValue {
    /** Meta documents the comment id as `id` or `comment_id`, depending on the login product. */
    id?: string;
    comment_id?: string;
    text?: string;
    from?: { id?: string; username?: string };
    media?: { id?: string };
}

export interface IInstagramWebhookPayload {
    object?: string;
    entry?: Array<{
        id?: string;
        changes?: Array<{ field?: string; value?: IInstagramCommentValue }>;
    }>;
}
