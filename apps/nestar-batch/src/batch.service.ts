import { Injectable } from '@nestjs/common';

@Injectable()
export class BatchService {
	public async batchRollback(): Promise<void> {
		console.log('batchRollback');
	}
	public async batchTopAgents(): Promise<void> {
		console.log('batchTopAgents');
	}
	public async batchTopProperties(): Promise<void> {
		console.log('batchTopProperties');
	}
	getHello(): string {
		return 'Welcome nestar-batch server!';
	}
}
