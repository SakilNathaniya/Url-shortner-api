import 'reflect-metadata';
import { IsNotEmpty, IsOptional, IsString, Length, Matches, Validate } from 'class-validator';
import { IsValidHttpUrl } from './validators/UrlValidator';

export class CreateUrl {
    @IsNotEmpty({ message: 'URL is required' })
    @IsString({ message: 'URL must be a string' })
    @Length(10, 2048, { message: "URL must be between 10 and 2048 characters" })
    @Validate(IsValidHttpUrl)
    public longUrl: string;

    @IsOptional()
    @IsString()
    @Matches(/^[a-zA-Z0-9]+$/, {
        message: "customAlias can contain only letters and numbers",
    })
    @Length(3, 10, {
        message: "customAlias must be between 3 and 10 characters",
    })
    public customAlias?: string;
}