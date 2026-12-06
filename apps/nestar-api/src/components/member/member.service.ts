import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
// import * as bcrypt from 'bcryptjs';
import { Model } from 'mongoose';
import { Member } from '../../libs/dto/member/member';
import { MemberInput } from '../../libs/dto/member/member.input';

@Injectable()
export class MemberService {
	constructor(@InjectModel('Member') private readonly memberModel: Model<Member>) {}
	public async signup(input: MemberInput): Promise<Member> {
		// TODO Hash Password
		// input.memberPassword = await bcrypt.hash(input.memberPassword, 10);
		try {
			const result = await this.memberModel.create(input);
			//TODO Authentication via Token
			return result;
		} catch (err) {
			console.log('err: Service.model: ', err);
			throw new BadRequestException(err);
		}
	}
	public async login(): Promise<string> {
		return 'login executed';
	}
	public async updateMember(): Promise<string> {
		return 'updateMember executed';
	}
	public async getMember(): Promise<string> {
		return 'getMember executed';
	}
}
