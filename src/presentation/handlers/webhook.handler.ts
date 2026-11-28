import { Body, Controller, ForbiddenException, Get, HttpCode, HttpStatus, Inject, Post, Query, UseGuards } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import type { IApplicationConfig } from '../../domain/interfaces/config/application-config.interface';
import { INJECTION_TOKENS } from '../../domain/injection-tokens';
import type { IProcessCommentUseCase } from '../../domain/interfaces/usecases/process-comment.usecase';
import { safeCompare } from '../guards/safe-compare';
import { WebhookSignatureGuard } from '../guards/webhook-signature.guard';
import { mapCommentEvents } from '../mappers/instagram-webhook.mapper';
import type { IInstagramWebhookPayload } from '../mappers/instagram-webhook.payload';

@Controller('webhooks/instagram')
export class WebhookController {
    constructor(
        private readonly configService: ConfigService<IApplicationConfig, true>,
        @Inject(INJECTION_TOKENS.processCommentUseCase)
        private readonly processCommentUseCase: IProcessCommentUseCase,
    ) { }

    /** Subscription handshake: Meta expects the challenge echoed back. */
    @Get()
    verify(
        @Query('hub.mode') mode: string,
        @Query('hub.verify_token') verifyToken: string,
        @Query('hub.challenge') challenge: string,
    ): string {
        const { webhookVerifyToken } = this.configService.get('meta', { infer: true });

        if (mode !== 'subscribe' || !safeCompare(verifyToken, webhookVerifyToken)) {
            throw new ForbiddenException('Webhook verification failed');
        }

        return challenge;
    }

    @Post()
    @HttpCode(HttpStatus.OK)
    @UseGuards(WebhookSignatureGuard)
    async receive(@Body() payload: IInstagramWebhookPayload): Promise<string> {
        // Awaited on purpose: serverless platforms freeze the process once the response is sent.
        for (const event of mapCommentEvents(payload)) {
            await this.processCommentUseCase.execute(event);
        }

        return 'EVENT_RECEIVED';
    }
}
