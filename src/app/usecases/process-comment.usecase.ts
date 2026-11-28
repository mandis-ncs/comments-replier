import { Inject, Injectable, Logger } from '@nestjs/common';

import type { Account } from '../../domain/entities/account/account.entity';
import type { Rule } from '../../domain/entities/rule/rule.entity';
import { INJECTION_TOKENS } from '../../domain/injection-tokens';
import type { IAccountRepository } from '../../domain/interfaces/repositories/account.repository';
import type { IProcessedCommentRepository } from '../../domain/interfaces/repositories/processed-comment.repository';
import type { IRuleRepository } from '../../domain/interfaces/repositories/rule.repository';
import type { IMetaGateway } from '../../domain/interfaces/services/meta.service';
import type { IProcessCommentUseCase, IProcessCommentUseCaseRequest } from '../../domain/interfaces/usecases/process-comment.usecase';

@Injectable()
export class ProcessCommentUseCase implements IProcessCommentUseCase {
    private readonly logger = new Logger(ProcessCommentUseCase.name);

    constructor(
        @Inject(INJECTION_TOKENS.metaGateway)
        private readonly metaGateway: IMetaGateway,
        @Inject(INJECTION_TOKENS.accountRepository)
        private readonly accountRepository: IAccountRepository,
        @Inject(INJECTION_TOKENS.ruleRepository)
        private readonly ruleRepository: IRuleRepository,
        @Inject(INJECTION_TOKENS.processedCommentRepository)
        private readonly processedCommentRepository: IProcessedCommentRepository,
    ) { }

    async execute(params: IProcessCommentUseCaseRequest): Promise<void> {
        const account = await this.accountRepository.findByIgUserId(params.igUserId);
        if (!account || this.isOwnComment(account, params)) return;

        const rules = await this.ruleRepository.findActiveByAccount(account.igUserId);
        const rule = this.findBestMatch(rules, params);
        if (!rule) return;

        const isNewComment = await this.processedCommentRepository.register(params.commentId);
        if (!isNewComment) return;

        await this.reply(account, rule, params.commentId);
    }

    /** Prevents the bot from answering its own replies in an endless loop. */
    private isOwnComment(account: Account, params: IProcessCommentUseCaseRequest): boolean {
        return params.authorId === account.igUserId || params.authorUsername === account.igUsername;
    }

    private findBestMatch(rules: Rule[], params: IProcessCommentUseCaseRequest): Rule | undefined {
        return rules
            .filter(rule => rule.matches(params.text, params.mediaId))
            .sort((first, second) => second.specificity - first.specificity)[0];
    }

    /** The public reply and the direct message fail independently from each other. */
    private async reply(account: Account, rule: Rule, commentId: string): Promise<void> {
        await this.attempt(`public reply to comment ${commentId}`, () =>
            this.metaGateway.replyToComment(commentId, rule.pickReply(), account.accessToken),
        );

        const { dmMessage } = rule;
        if (!dmMessage) return;

        await this.attempt(`private reply to comment ${commentId}`, () =>
            this.metaGateway.sendPrivateReply({
                pageId: account.fbPageId,
                pageAccessToken: account.accessToken,
                commentId,
                message: dmMessage,
            }),
        );
    }

    private async attempt(description: string, action: () => Promise<void>): Promise<void> {
        try {
            await action();
            this.logger.log(`Sent ${description}`);
        } catch (error) {
            this.logger.error(`Failed to send ${description}: ${(error as Error).message}`);
        }
    }
}
