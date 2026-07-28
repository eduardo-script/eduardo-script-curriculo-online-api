import { BadRequestException, Body, Controller, Get, Post, Query } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
import { UsuarioRequestDto } from './dto/usuario_request.dto';
import { UsuarioModel } from './usuario.model';
import { ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Usuario')
@Controller('usuarios')
export class UsuariosController {
    constructor(
        private readonly usuarioService: UsuariosService
    ){}

    @Post()
    @ApiOperation({
        summary: 'Registrar um novo usuário',
        description:'Cria um novo usuario para gerar um perfil'
    })
    @ApiBody({ type: UsuarioRequestDto })
    @ApiResponse({
        status: 201,
        description: 'Usuário criado com sucesso',
        type: UsuarioRequestDto
    })
    @ApiResponse({
        status: 400,
        description: 'Usuário com email já registrado',
        type: BadRequestException
    })
    async registrarUsuario(@Body() request: UsuarioRequestDto): Promise<void> {
        await this.usuarioService.addUsuario(request)
    }

    @Get()
    async carregarUsuarios():Promise<UsuarioModel[]> {
        return await this.usuarioService.listarUsuarios()
    }

    //deverá filtrar um usuário pelo id ou email
    // ex.: http://localhost:3000/usuarios?id=
    // ex.: http://localhost:3000/usuarios?email=
    @Get("/filtrar")
    async filtrarUsuario(
        @Query("data") data: {id: string, email:string})
        :Promise<UsuarioModel | null> {
           return  await this.usuarioService.filtrar(data)
    }
}
