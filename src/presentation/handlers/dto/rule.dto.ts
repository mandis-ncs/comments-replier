import { Transform } from 'class-transformer';
import {
    ArrayNotEmpty,
    IsArray,
    IsBoolean,
    IsNotEmpty,
    IsNumberString,
    IsOptional,
    IsString,
    MaxLength,
    ValidateIf,
} from 'class-validator';

const MAX_DM_LENGTH = 1000;

const trim = ({ value }: { value: unknown }): unknown =>
    typeof value === 'string' ? value.trim() : value;

const trimEach = ({ value }: { value: unknown }): unknown =>
    Array.isArray(value) ? value.map(item => trim({ value: item })) : value;

/** Unlike `IsOptional`, rejects an explicit `null`. */
const IsOmittable = () => ValidateIf((_object, value) => value !== undefined);

export class CreateRuleRequestDto {
    @IsNumberString()
    igUserId: string;

    @IsOptional()
    @IsNumberString()
    mediaId?: string;

    @Transform(trim)
    @IsString()
    @IsNotEmpty()
    keyword: string;

    @Transform(trimEach)
    @IsArray()
    @ArrayNotEmpty()
    @IsString({ each: true })
    @IsNotEmpty({ each: true })
    replyTemplates: string[];

    @IsOmittable()
    @Transform(trim)
    @IsString()
    @MaxLength(MAX_DM_LENGTH)
    dmMessage?: string;

    @IsOmittable()
    @IsBoolean()
    isActive?: boolean;
}

export class UpdateRuleRequestDto {
    @IsOmittable()
    @Transform(trim)
    @IsString()
    @IsNotEmpty()
    keyword?: string;

    @IsOmittable()
    @Transform(trimEach)
    @IsArray()
    @ArrayNotEmpty()
    @IsString({ each: true })
    @IsNotEmpty({ each: true })
    replyTemplates?: string[];

    @IsOmittable()
    @Transform(trim)
    @IsString()
    @MaxLength(MAX_DM_LENGTH)
    dmMessage?: string;

    @IsOmittable()
    @IsBoolean()
    isActive?: boolean;
}
