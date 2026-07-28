import { ApiProperty } from "@nestjs/swagger"
import { IsEmail, IsNotEmpty, MinLength, ValidationArguments } from "class-validator"

export class UsuarioRequestDto {

    @ApiProperty({
      example: 'joao@mail.com',
      description: 'Informar um email valido'
    })
    @IsNotEmpty({ message: "Campo EMAIL obrigatório"})
    @IsEmail({},{message: "Informe um e-mail válido."})
    email:string

    @ApiProperty({
      example: '@Gel2305',
      description: 'Informar uma senha no minimo de 6 caracteres'
    })
    @IsNotEmpty({ message: "Campo SENHA obrigatório"})
    @MinLength(6, {
    message: (args: ValidationArguments) =>
      `O campo '${args.property}' deve conter no mínimo 
        ${args.constraints[0]} caracteres.`,
    })
    senha:string
}