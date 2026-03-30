import { Type } from "class-transformer";
import { IsNumber, IsOptional, IsString } from "class-validator";

export class CreateProductDto{
    @IsString()
    name:string;

    @IsNumber()
    @Type(()=>Number)
    price:number;

    @IsString()
    description:string;

    @IsString()
    category:string;

    @IsOptional()
    @IsString()
    image:string;

    @IsOptional()
    rating?:{
        rate:number;
        count:number;
    }
}