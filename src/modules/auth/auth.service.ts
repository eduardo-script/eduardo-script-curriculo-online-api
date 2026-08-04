import { BadRequestException, Injectable } from '@nestjs/common';
import { UsuariosService } from '../usuarios/usuarios.service';
import bcrypt from 'bcrypt'
import { UsuarioRequestDto } from '../usuarios/dto/usuario_request.dto';

@Injectable()
export class AuthService {
    constructor(
        private readonly usuarioService: UsuariosService
    ){}

    async logarUsuario(request: UsuarioRequestDto):Promise<string> {
        const usuario = await this.usuarioService
            .buscarUsuarioPeloEmail(request.email)
        
        const confirmaSenha = await bcrypt.compare(request.senha, usuario.senha)
        
        if(!confirmaSenha) {
            throw new BadRequestException("Usuário ou senha inválida")
        }

        return "FQDPZeu5wfQTUuSJk4EytLPevTBEU3wdJRjL1Dy3HIrBnUN1ypWw"
    }
}
