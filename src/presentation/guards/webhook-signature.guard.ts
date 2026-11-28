import { createHmac } from 'node:crypto';

import { CanActivate, ExecutionContext, Injectable, RawBodyRequest, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { FastifyRequest } from 'fastify';

import type { IApplicationConfig } from '../../domain/interfaces/config/application-config.interface';

import { safeCompare } from './safe-compare';

/** Ensures the webhook payload was signed by Meta with the app secret. */
@Injectable()
export class WebhookSignatureGuard implements CanActivate {
    constructor(
        private readonly configService: ConfigService<IApplicationConfig, true>,
    ) { }

    canActivate(context: ExecutionContext): boolean {
        const request = context.switchToHttp().getRequest<RawBodyRequest<FastifyRequest>>();
        const { appSecret } = this.configService.get('meta', { infer: true });

        const hash = createHmac('sha256', appSecret)
            .update(request.rawBody ?? '')
            .digest('hex');

        if (!safeCompare(request.headers['x-hub-signature-256'], `sha256=${hash}`)) {
            throw new UnauthorizedException('Invalid webhook signature');
        }

        return true;
    }
}
