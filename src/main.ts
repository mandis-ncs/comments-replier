import 'reflect-metadata';

import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
// Vercel detects NestJS only when the entrypoint imports @nestjs/core directly.
import { NestFactory } from '@nestjs/core';
import { FastifyAdapter, type NestFastifyApplication } from '@nestjs/platform-fastify';

import type { IApplicationConfig } from './domain/interfaces/config/application-config.interface';
import { MainModule } from './infra/nest/modules/main.module';
import { DomainExceptionFilter } from './presentation/filters/domain-exception.filter';

async function bootstrap(): Promise<void> {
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

void bootstrap();
