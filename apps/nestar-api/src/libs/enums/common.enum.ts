import { registerEnumType } from '@nestjs/graphql';
export enum Message {
	SOMETHING_WENT_WRONG = 'Something went wrong. Please try again later.',
	NO_DATA_FOUND = 'No matching data was found.',
	CREATE_FAILED = 'Failed to create the record. Please try again.',
	UPDATE_FAILED = 'Failed to update the record. Please try again.',
	REMOVE_FAILED = 'Failed to remove the item. Please try again.',
	DELETE_FAILED = 'Failed to delete the record. Please try again.',
	UPLOAD_FAILED = 'File upload failed. Please try again.',
	BAD_REQUEST = 'Invalid request. Please check your input and try again.',
	USED_MEMBER_NICK_OR_PHONE = 'The member nick or phone number is already in use. Please choose a different one.',
	NO_MEMBER_NICK = 'No member with that member nick.',
	BLOCKED_MEMBER = 'Your account has been blocked. Please contact support.',
	WRONG_PASSWORD = 'Incorrect password. Please try again.',
	NOT_AUTHENTICATED = 'You are not authenticated. Please log in to continue.',
	TOKEN_NOT_EXIST = 'Authentication token is missing.',
	ONLY_SPECIFIC_ROLES_ALLOWED = 'You do not have permission to perform this action.',
	NOT_ALLOWED_REQUEST = 'This request is not allowed.',
	PROVIDE_ALLOWED_FORMAT = 'Invalid file format. Please upload a supported format.',
	SELF_SUBSCRIPTION_DENIED = 'You cannot subscribe to your own account.',
}
export enum Direction {
	ASC = 1,
	DESC = -1,
}
registerEnumType(Direction, {
	name: 'Direction',
});
