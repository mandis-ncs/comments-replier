import type { IProcessCommentUseCaseRequest } from '../../domain/interfaces/usecases/process-comment.usecase';

import type { IInstagramWebhookPayload } from './instagram-webhook.payload';

/** Extracts the comment events from a webhook payload, skipping anything else. */
export const mapCommentEvents = (payload: IInstagramWebhookPayload): IProcessCommentUseCaseRequest[] => {
    if (payload.object !== 'instagram') return [];

    return (payload.entry ?? []).flatMap(entry =>
        (entry.changes ?? []).flatMap(({ field, value }) => {
            const commentId = value?.id ?? value?.comment_id;
            if (field !== 'comments' || !entry.id || !commentId) return [];

            return [{
                igUserId: entry.id,
                commentId,
                text: value?.text ?? '',
                mediaId: value?.media?.id,
                authorId: value?.from?.id,
                authorUsername: value?.from?.username,
            }];
        }),
    );
};
