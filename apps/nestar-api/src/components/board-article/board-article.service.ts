import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { AuthService } from '../auth/auth.service';
import { ViewService } from '../view/view.service';
import { BoardArticle } from '../../libs/dto/board-article/board-article';
import { Model } from 'mongoose';

@Injectable()
export class BoardArticleService {
	constructor(
		@InjectModel('boardArticles') private readonly boardArticleModel: Model<BoardArticle>,
		private authService: AuthService,
		private viewService: ViewService,
	) {}
}
