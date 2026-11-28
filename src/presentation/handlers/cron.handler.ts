import { Controller, Get, Inject, UseGuards } from '@nestjs/common';

import { INJECTION_TOKENS } from '../../domain/injection-tokens';
import type { IRefreshTokensUseCase } from '../../domain/interfaces/usecases/refresh-tokens.usecase';
import { CronSecretGuard } from '../guards/cron-secret.guard';

@Controller('cron')
@UseGuards(CronSecretGuard)
export class CronController {
    constructor(
        @Inject(INJECTION_TOKENS.refreshTokensUseCase)
        private readonly refreshTokensUseCase: IRefreshTokensUseCase,
    ) { }

    @Get('refresh-tokens')
    refreshTokens() {
        return this.refreshTokensUseCase.execute();
    }
}
