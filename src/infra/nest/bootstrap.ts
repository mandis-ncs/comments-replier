import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { FastifyAdapter, type NestFastifyApplication } from '@nestjs/platform-fastify';

import type { IApplicationConfig } from '../../domain/interfaces/config/application-config.interface';
import { DomainExceptionFilter } from '../../presentation/filters/domain-exception.filter';

import { MainModule } from './modules/main.module';

export async function bootstrap(): Promise<void> {
  const app = await NestFactory.create<NestFastifyApplication>(
    MainModule,
    new FastifyAdapter(),
    // The raw body is required to validate the webhook signature.
    { rawBody: true },
  );

  const configService = app.get<ConfigService<IApplicationConfig, true>>(
    ConfigService,
  );
  const appConfig = configService.get('app', { infer: true });

  app.setGlobalPrefix('api');
  app.useGlobalPipes(new ValidationPipe({ transform: true, whitelist: true }));
  app.useGlobalFilters(new DomainExceptionFilter());
  app.enableCors({
    origin: appConfig.frontendUrl,
    methods: ['GET', 'POST', 'PATCH', 'DELETE'],
  });

  await app.listen({ port: appConfig.port, host: '0.0.0.0' });
}
