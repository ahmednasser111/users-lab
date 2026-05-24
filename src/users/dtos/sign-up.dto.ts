import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsEnum,
  IsNumber,
  IsString,
  Matches,
  Max,
  Min,
  MinLength,
} from 'class-validator';
import { UserRole } from '../schemas/user.schema';

export class SignUpDto {
  @ApiProperty({ example: 'ahmed@example.com' })
  @IsEmail({}, { message: 'Invalid email address' })
  email: string;

  @ApiProperty({ example: 'Pass1234', description: 'Min 8 chars, alphanumeric' })
  @IsString()
  @MinLength(8, { message: 'Password must be at least 8 characters' })
  @Matches(/^(?=.*[a-zA-Z])(?=.*[0-9])/, {
    message: 'Password must contain both letters and numbers',
  })
  password: string;

  @ApiProperty({ example: 'Ahmed Mohamed' })
  @IsString()
  fullName: string;

  @ApiProperty({ example: 25, minimum: 16, maximum: 60 })
  @IsNumber()
  @Min(16, { message: 'Age must be at least 16' })
  @Max(60, { message: 'Age must be at most 60' })
  age: number;

  @ApiProperty({ example: '01012345678', description: '11 digits starting with 01' })
  @IsString()
  @Matches(/^01[0-9]{9}$/, {
    message: 'Mobile number must be 11 digits and start with 01',
  })
  mobileNumber: string;

  @ApiProperty({ enum: UserRole, example: UserRole.NORMAL })
  @IsEnum(UserRole, { message: 'Role must be admin or normal' })
  role: UserRole;
}
