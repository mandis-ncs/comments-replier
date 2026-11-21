import { IsNotEmpty } from 'class-validator';

export class ConnectAccountRequestDto {
    @IsNotEmpty()
    shortLivedToken: string;

    ownerName?: string;
}
