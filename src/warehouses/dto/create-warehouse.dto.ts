import { Type } from "class-transformer";
import { IsNumber, IsOptional, IsString, Min, MinLength } from "class-validator";

export class CreateWarehouseDto {
    @IsString()
    @MinLength(3,{message:'El nombre no debe ser menor a 3 caracteres'})
    name:string;

    @Type(() => Number)
    @IsNumber()
    @Min(1,{message:'El status solo debe tener al menos 1 caracter'})
    state:number;

    @IsString()
    _token:string;

    @IsOptional()
    user:any;
}
