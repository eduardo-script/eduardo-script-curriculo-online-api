import { Module } from '@nestjs/common';
import { EscolaridadesController } from './escolaridades.controller';
import { EscolaridadesService } from './escolaridades.service';

@Module({
  controllers: [EscolaridadesController],
  providers: [EscolaridadesService]
})
export class EscolaridadesModule {}
