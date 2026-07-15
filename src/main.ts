import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { AppModule } from './app.module';
import { Logger, ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.TCP,
      options: {
        port: +(process.env.PORT || 3001),
      },
    },
  );
  app.useGlobalPipes(new ValidationPipe());
  await app.listen();
  Logger.log(`Microservice is listening on port ${process.env.PORT || 3001}`);
}
bootstrap();

