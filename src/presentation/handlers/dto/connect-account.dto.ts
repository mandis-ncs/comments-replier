import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class ConnectAccountRequestDto {
    @IsString()
    @IsNotEmpty()
    shortLivedToken: string;

    @IsOptional()
    @IsString()
    ownerName?: string;
}
