import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Inject, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';

import { INJECTION_TOKENS } from '../../domain/injection-tokens';
import type { IManageRulesUseCase } from '../../domain/interfaces/usecases/manage-rules.usecase';
import { ApiKeyGuard } from '../guards/api-key.guard';

import { AccountQueryDto } from './dto/account-query.dto';
import { CreateRuleRequestDto, UpdateRuleRequestDto } from './dto/rule.dto';

@Controller('rules')
@UseGuards(ApiKeyGuard)
export class RuleController {
    constructor(
        @Inject(INJECTION_TOKENS.manageRulesUseCase)
        private readonly manageRulesUseCase: IManageRulesUseCase,
    ) { }

    @Get()
    listRules(@Query() query: AccountQueryDto) {
        return this.manageRulesUseCase.list(query.igUserId);
    }

    @Post()
    createRule(@Body() request: CreateRuleRequestDto) {
        return this.manageRulesUseCase.create({ ...request, isActive: request.isActive ?? true });
    }

    @Patch(':id')
    updateRule(@Param('id') id: string, @Body() request: UpdateRuleRequestDto) {
        return this.manageRulesUseCase.update(id, { ...request });
    }

    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    removeRule(@Param('id') id: string) {
        return this.manageRulesUseCase.remove(id);
    }
}
