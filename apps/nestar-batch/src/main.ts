import { NestFactory } from '@nestjs/core';
import { nestar_apiBatchModule } from './nestar-batch.module';

async function bootstrap() {
  const app = await NestFactory.create(nestar_apiBatchModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
