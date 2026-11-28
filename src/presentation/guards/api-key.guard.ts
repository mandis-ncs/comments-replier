import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { FastifyRequest } from 'fastify';

import type { IApplicationConfig } from '../../domain/interfaces/config/application-config.interface';

import { safeCompare } from './safe-compare';

@Injectable()
export class ApiKeyGuard implements CanActivate {
    constructor(
        private readonly configService: ConfigService<IApplicationConfig, true>,
    ) { }

    canActivate(context: ExecutionContext): boolean {
        const request = context.switchToHttp().getRequest<FastifyRequest>();
        const { internalApiKey } = this.configService.get('security', { infer: true });

        if (!safeCompare(request.headers['x-api-key'], internalApiKey)) {
            throw new UnauthorizedException('Invalid API key');
        }

        return true;
    }
}
