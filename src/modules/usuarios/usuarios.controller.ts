import { Body, Controller, Post } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
import { UsuarioRequestDto } from './dto/usuario_request.dto';

@Controller('usuarios')
export class UsuariosController {
    constructor(
        private readonly usuarioService: UsuariosService
    ){}

    // INSOMNIA => http://localhost:3000/usuarios
    @Post()
    async registrarUsuario(@Body() request: UsuarioRequestDto): Promise<void> {
        await this.usuarioService.addUsuario(request)
    }
}
