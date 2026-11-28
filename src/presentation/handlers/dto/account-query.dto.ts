import { IsNumberString } from 'class-validator';

export class AccountQueryDto {
    @IsNumberString()
    igUserId: string;
}
