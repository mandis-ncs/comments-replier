import { Body, Controller, Inject, Post } from "@nestjs/common";
import { ConnectAccountRequestDto } from "./dto/connect-account.dto";
import { type IConnectAccountUseCase } from "../../domain/interfaces/usecases/connect-account.usecase";

@Controller('accounts')
export class AccountController {
    constructor(
        @Inject('IConnectAccountUseCase')
        private readonly connectAccountUseCase: IConnectAccountUseCase,
    ) { }

    //TODO Add to require at least an api key
    @Post('connect')
    async connectAccount(
        @Body()
        request: ConnectAccountRequestDto
    ) {
        try {
            return this.connectAccountUseCase.execute(request);
        } catch (error) {
            throw error; //TODO Handle error
        }
    }
}