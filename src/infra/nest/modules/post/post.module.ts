import { Module } from '@nestjs/common';

import { ListPostsUseCase } from '../../../../app/usecases/list-posts.usecase';
import { INJECTION_TOKENS } from '../../../../domain/injection-tokens';
import { PostController } from '../../../../presentation/handlers/post.handler';
import { AccountModule } from '../account/account.module';

@Module({
  imports: [AccountModule],
  providers: [{ provide: INJECTION_TOKENS.listPostsUseCase, useClass: ListPostsUseCase }],
  controllers: [PostController],
})
export class PostModule {}
