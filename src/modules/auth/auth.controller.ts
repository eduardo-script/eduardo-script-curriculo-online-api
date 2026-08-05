import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsuarioRequestDto } from '../usuarios/dto/usuario_request.dto';
import { AuthResponseDto } from './dto/auth_response.dto';

@Controller('auth')
export class AuthController {
    constructor(
        private readonly authService: AuthService
    ){}

    @Post()
    async logar(@Body() request: UsuarioRequestDto): Promise<AuthResponseDto> {
        return await this.authService.logarUsuario(request)
    }
}
