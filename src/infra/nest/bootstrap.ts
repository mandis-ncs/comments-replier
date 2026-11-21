import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';

import { IApplicationConfig } from '../../domain/interfaces/config/application-config.interface';

import { MainModule } from './modules/main.module';

export async function bootstrap(): Promise<void> {
  const app = await NestFactory.create<NestFastifyApplication>(
    MainModule,
    new FastifyAdapter(),
  );

  const configService = app.get<ConfigService<IApplicationConfig, true>>(
    ConfigService,
  );
  const appConfig = configService.get('app', { infer: true });

  app.useGlobalPipes(new ValidationPipe({ transform: true }));
  app.enableCors({
    origin: appConfig.frontendUrl,
  });

  await app.listen({ port: appConfig.port, host: '0.0.0.0' });
}
