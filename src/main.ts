import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { setupSwagger } from './config/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe());
  setupSwagger(app)
<<<<<<< HEAD
<<<<<<< HEAD
  await app.listen(process.env.PORT ?? 3001);
=======
  await app.listen(process.env.PORT ?? 3000);
>>>>>>> feature/configurar-projeto
=======
  await app.listen(process.env.PORT ?? 3000);
>>>>>>> feature/autenticar-usuario
}
bootstrap();
