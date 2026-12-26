import { Controller, Get, Logger } from '@nestjs/common';
import { BatchService } from './batch.service';
import { Cron, Interval, Timeout } from '@nestjs/schedule';
import { BATCH_ROLLBACK, BATCH_TOP_AGENTS, BATCH_TOP_PROPERTIES } from './lib/config';

@Controller()
export class BatchController {
	constructor(private readonly batchService: BatchService) {}
	private logger: Logger = new Logger('BatchController');

	// @Interval(1000)
	// handleInterval() {
	// 	this.logger.debug('Interval test');
	// }
	@Timeout(1000)
	handleTimeout() {
		this.logger.debug('Batch Server is ready');
	}
	@Cron('00 * * * * *', { name: BATCH_ROLLBACK })
	public async batchRollback() {
		this.logger['context'] = BATCH_ROLLBACK;
		this.logger.debug('EXECUTED');
		await this.batchService.batchTopAgents();
	}
	@Cron('20 * * * * *', { name: BATCH_TOP_AGENTS })
	public async batchTopAgents() {
		this.logger['context'] = BATCH_TOP_AGENTS;
		this.logger.debug('EXECUTED');
		await this.batchService.batchTopAgents();
	}
	@Cron('40 * * * * *', { name: BATCH_TOP_PROPERTIES })
	public async batchTopProperties() {
		this.logger['context'] = BATCH_TOP_PROPERTIES;
		this.logger.debug('EXECUTED');
		await this.batchService.batchTopAgents();
	}
	@Get()
	getHello(): string {
		return this.batchService.getHello();
	}
}
