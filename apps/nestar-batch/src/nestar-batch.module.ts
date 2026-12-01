import { Module } from '@nestjs/common';
import { nestar_apiBatchController } from './nestar-batch.controller';
import { nestar_apiBatchService } from './nestar-batch.service';
@Module({
  imports: [],
  controllers: [nestar_apiBatchController],
  providers: [nestar_apiBatchService],
})
export class nestar_apiBatchModule {}
