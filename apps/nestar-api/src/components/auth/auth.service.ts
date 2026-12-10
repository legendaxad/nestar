import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { Member } from '../../libs/dto/member/member';
// import { shapeIntoMongoObjectId } from '../../libs/config'; // Uncomment if using this helper

@Injectable()
export class AuthService {
	// Inject NestJS JwtService to handle signing and verifying tokens
	constructor(private jwtService: JwtService) {}

	/**
	 * Hashes a plain-text password using a generated salt before saving to the database.
	 */
	public async hashPassword(memberPassword: string): Promise<string> {
		const salt = await bcrypt.genSalt();
		return await bcrypt.hash(memberPassword, salt);
	}

	/**
	 * Compares a plain-text login password with the stored hashed password.
	 */
	public async comparePasswords(password: string, hashedPassword: string): Promise<boolean> {
		return await bcrypt.compare(password, hashedPassword);
	}

	/**
	 * Generates a signed JWT containing essential member data.
	 */
	public async createToken(member: Member): Promise<string> {
		// Define the data stored inside the JWT payload
		const payload: Record<string, any> = {
			_id: member._id,
			memberNick: member.memberNick,
			memberType: member.memberType,
		};

		return await this.jwtService.signAsync(payload);
	}

	/**
	 * Decodes and verifies an incoming JWT, returning the authenticated member payload.
	 */
	public async verifyToken(token: string): Promise<Member> {
		const member = await this.jwtService.verifyAsync(token);

		// Convert the string _id from the token back into a MongoDB ObjectId if needed
		// member._id = shapeIntoMongoObjectId(member._id);

		return member;
	}
}
