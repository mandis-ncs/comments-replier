import { Controller, Get, Inject, Query, UseGuards } from '@nestjs/common';

import { INJECTION_TOKENS } from '../../domain/injection-tokens';
import type { IListPostsUseCase } from '../../domain/interfaces/usecases/list-posts.usecase';
import { ApiKeyGuard } from '../guards/api-key.guard';

import { AccountQueryDto } from './dto/account-query.dto';

@Controller('posts')
@UseGuards(ApiKeyGuard)
export class PostController {
    constructor(
        @Inject(INJECTION_TOKENS.listPostsUseCase)
        private readonly listPostsUseCase: IListPostsUseCase,
    ) { }

    @Get()
    listPosts(@Query() query: AccountQueryDto) {
        return this.listPostsUseCase.execute(query.igUserId);
    }
}
