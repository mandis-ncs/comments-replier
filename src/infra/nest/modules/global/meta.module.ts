import { Global, Module } from '@nestjs/common';

import { INJECTION_TOKENS } from '../../../../domain/injection-tokens';
import { MetaGateway } from '../../../meta/meta.service';

@Global()
@Module({
  providers: [{ provide: INJECTION_TOKENS.metaGateway, useClass: MetaGateway }],
  exports: [INJECTION_TOKENS.metaGateway],
})
export class MetaModule {}
