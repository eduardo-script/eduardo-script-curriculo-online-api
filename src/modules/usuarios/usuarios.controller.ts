import { Body, Controller, Get, Post } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
import { UsuarioRequestDto } from './dto/usuario_request.dto';
import { UsuarioModel } from './usuario.model';

@Controller('usuarios')
export class UsuariosController {
    constructor(
        private readonly usuarioService: UsuariosService
    ){}

    @Post()
    async registrarUsuario(@Body() request: UsuarioRequestDto): Promise<void> {
        await this.usuarioService.addUsuario(request)
    }

    @Get()
    async carregarUsuarios():Promise<UsuarioModel[]> {
        return await this.usuarioService.listarUsuarios()
    }
}
