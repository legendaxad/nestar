import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AuthService } from '../auth/auth.service';
import { MemberService } from '../member/member.service';
import { ViewService } from '../view/view.service';
import { LikeService } from '../like/like.service';
import { Follower, Following } from '../../libs/dto/follow/follow';

@Injectable()
export class FollowService {
	constructor(
		@InjectModel('follows') private readonly boardArticleModel: Model<Follower | Following>,
		private authService: AuthService,
		private memberService: MemberService,
	) {}
}
