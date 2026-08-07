import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { databaseOptions } from './config/datasource';
<<<<<<< HEAD
import { UsuariosModule } from './modules/usuarios/usuarios.module';
import { CandidatoModule } from './modules/candidato/candidato.module';
<<<<<<< HEAD
=======
>>>>>>> feature/configurar-projeto
=======
import { AuthModule } from './modules/auth/auth.module';
import { EscolaridadesModule } from './modules/escolaridades/escolaridades.module';
>>>>>>> feature/autenticar-usuario

@Module({
   imports: [
    ConfigModule.forRoot({
      envFilePath: '.env',
      isGlobal: true
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: () => databaseOptions()
<<<<<<< HEAD
    }),
    UsuariosModule,
<<<<<<< HEAD
    CandidatoModule,
EscolaridadesModule
=======
    })
>>>>>>> feature/configurar-projeto
=======
    CandidatoModule,
    AuthModule
>>>>>>> feature/autenticar-usuario
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
