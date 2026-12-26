import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Member } from '../../nestar-api/src/libs/dto/member/member';
import { Property } from '../../nestar-api/src/libs/dto/property/property';
import { MemberStatus, MemberType } from '../../nestar-api/src/libs/enums/member.enum';
import { PropertyStatus } from '../../nestar-api/src/libs/enums/property.enum';

@Injectable()
export class BatchService {
	constructor(
		@InjectModel('Member') private readonly memberModel: Model<Member>,
		@InjectModel('Property') private readonly propertyModel: Model<Property>,
	) {}

	// timestamps: false => rank updates must not change updatedAt, clients sort by it

	public async batchRollback(): Promise<void> {
		await Promise.all([
			this.propertyModel
				.updateMany(
					{ propertyStatus: PropertyStatus.ACTIVE, propertyRank: { $ne: 0 } }, //filter
					{ propertyRank: 0 },
					{ timestamps: false },
				)
				.exec(),
			this.memberModel
				.updateMany(
					{ memberStatus: MemberStatus.ACTIVE, memberType: MemberType.AGENT, memberRank: { $ne: 0 } },
					{ memberRank: 0 },
					{ timestamps: false },
				)
				.exec(),
		]);
	}
	public async batchTopProperties(): Promise<void> {
		const properties: Property[] = await this.propertyModel
			.find({
				propertyStatus: PropertyStatus.ACTIVE,
				propertyRank: 0,
			})
			.exec();

		const promisedList = properties.map(async (ele: Property) => {
			const { _id, propertyLikes, propertyViews } = ele;
			const rank = propertyLikes * 2 + propertyViews * 1;
			return await this.propertyModel.findByIdAndUpdate(_id, { propertyRank: rank });
		});
		await Promise.all(promisedList);
	}

	public async batchTopAgents(): Promise<void> {
		const agents: Member[] = await this.memberModel
			.find({
				memberType: MemberType.AGENT,
				memberStatus: MemberStatus.ACTIVE,
				memberRank: 0,
			})
			.exec();

		const promisedList = agents.map(async (ele: Member) => {
			const { _id, memberProperties, memberLikes, memberArticles, memberViews } = ele;
			const rank = memberProperties * 5 + memberArticles * 3 + memberLikes * 2 + memberViews * 1;
			return await this.memberModel.findByIdAndUpdate(_id, { memberRank: rank });
		});
		await Promise.all(promisedList);
	}
	getHello(): string {
		return 'Welcome nestar-batch server!';
	}
}
