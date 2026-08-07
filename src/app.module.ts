import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { databaseOptions } from './config/datasource';
<<<<<<< HEAD
import { UsuariosModule } from './modules/usuarios/usuarios.module';
import { CandidatoModule } from './modules/candidato/candidato.module';
=======
>>>>>>> feature/configurar-projeto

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
    CandidatoModule
=======
    })
>>>>>>> feature/configurar-projeto
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
