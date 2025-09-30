import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

//Crea el servidorque estará escuchando en el puerto 3000 y es el que levantará el BackEnd
async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe({forbidUnknownValues:false})); // esta linea se tomó de la documemtacion de ht
  
  // //await app.listen(process.env.PORT ?? 3000); //original

  // //$env:HOST="192.168.1.92"; npm run start
  // //await app.listen(3000, process.env.HOST || 'LocalHost');//si funciona pero toma ambas

  // //await app.listen(3000, '192.168.1.92' || 'LocalHost');//VV
  await app.listen(3000, '0.0.0.0');
}

bootstrap();