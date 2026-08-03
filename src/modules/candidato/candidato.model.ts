import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm"
import { UsuarioModel } from "../usuarios/usuario.model"
import { Sexo } from "./sexo.enun"
import { EstadoCivil } from "./estado_civil.enun"

@Entity("candidatos")
export class CandidatoModel {

    @PrimaryGeneratedColumn("uuid")
    id: string

    @Column()
    cpf: string

    @Column({ name: "nome"})
    nomeCompleto:string

    @Column({ name: "dt_nascimento"})
    dataNascimento: Date

    @Column({ 
        type: "enum", 
        enum: Sexo, 
        default: Sexo.OUTROS 
    })
    sexo: Sexo 

    @Column({ 
        name: "est_civil",
        type: "enum", 
        enum: EstadoCivil, 
        default: EstadoCivil.SOLTEIRO 
    })
    estadoCivil: EstadoCivil

    @OneToOne(() => UsuarioModel)
    @JoinColumn({name: "usuario_id"})
    usuario: UsuarioModel
}