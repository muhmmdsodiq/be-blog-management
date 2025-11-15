import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  MinLength,
  IsNotEmpty,
  IsOptional,
  IsArray,
} from 'class-validator';

export class CreatePostDto {
  @ApiProperty({ example: 'My First Post' })
  @IsString()
  @IsNotEmpty()
  @MinLength(5)
  title: string;

  @ApiProperty({ example: 'This is the content of my first post.' })
  @IsString()
  @IsNotEmpty()
  content: string;

  @ApiProperty({ example: ['nestjs', 'typescript'], required: false })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags: string[];

  @ApiProperty({ example: ['Technology'], required: false })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  categories: string[];
}
