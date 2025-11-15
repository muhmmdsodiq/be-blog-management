import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsEmail } from 'class-validator';

export class RegisterDto {
  @ApiProperty({ example: 'muhmmdsodiq@gmail.com' })
  @IsString()
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'Muhammad Sodiq' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'password12345@' })
  @IsString()
  @IsNotEmpty()
  password: string;
}
