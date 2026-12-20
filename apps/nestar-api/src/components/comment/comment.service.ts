import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AuthService } from '../auth/auth.service';
import { MemberService } from '../member/member.service';
import { ViewService } from '../view/view.service';
import { Comment } from '../../libs/dto/comment/comment';

@Injectable()
export class CommentService {
	constructor(
		@InjectModel('comments') private readonly commentSchemamodel: Model<Comment>,
		private authService: AuthService,
		private memberService: MemberService,
		private viewService: ViewService,
	) {}
}
