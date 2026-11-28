import { ArgumentsHost, Catch, ExceptionFilter, HttpStatus, Logger } from '@nestjs/common';
import type { FastifyReply } from 'fastify';

import { DomainError, NotFoundError, UnprocessableError } from '../../domain/errors/domain.errors';

@Catch(DomainError)
export class DomainExceptionFilter implements ExceptionFilter<DomainError> {
    private readonly logger = new Logger(DomainExceptionFilter.name);

    catch(error: DomainError, host: ArgumentsHost): void {
        const statusCode = this.resolveStatus(error);

        this.logger.warn(`${error.name}: ${error.message}`);

        host.switchToHttp()
            .getResponse<FastifyReply>()
            .status(statusCode)
            .send({ statusCode, message: error.message });
    }

    private resolveStatus(error: DomainError): HttpStatus {
        if (error instanceof NotFoundError) return HttpStatus.NOT_FOUND;
        if (error instanceof UnprocessableError) return HttpStatus.UNPROCESSABLE_ENTITY;

        return HttpStatus.BAD_GATEWAY;
    }
}
