import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { FastifyRequest } from 'fastify';

import type { IApplicationConfig } from '../../domain/interfaces/config/application-config.interface';

import { safeCompare } from './safe-compare';

@Injectable()
export class CronSecretGuard implements CanActivate {
    constructor(
        private readonly configService: ConfigService<IApplicationConfig, true>,
    ) { }

    canActivate(context: ExecutionContext): boolean {
        const request = context.switchToHttp().getRequest<FastifyRequest>();
        const { cronSecret } = this.configService.get('security', { infer: true });

        if (!safeCompare(request.headers.authorization, `Bearer ${cronSecret}`)) {
            throw new UnauthorizedException('Invalid cron secret');
        }

        return true;
    }
}
