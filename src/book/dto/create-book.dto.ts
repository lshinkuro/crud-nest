import { IsString, IsOptional, Validate } from 'class-validator';
import { TitleDescriptionNotEqual } from '../validators/book.validators';

export class CreateBookDto {
  @IsString()
  title: string;

  @IsString()
  author: string;

  @IsOptional()
  @IsString()
  description?: string;

  @Validate(TitleDescriptionNotEqual)
  checkTitleAndDesc: string; // dummy field just to trigger validator
}
