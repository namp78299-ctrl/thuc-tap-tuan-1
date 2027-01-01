import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Dùng cổng 3001 vì frontend đã dùng cổng 3000.
  await app.listen(process.env.PORT ?? 3001);
}
await bootstrap();
