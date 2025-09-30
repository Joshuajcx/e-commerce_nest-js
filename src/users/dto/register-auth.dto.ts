import { IsEmail, IsNotEmpty,  MinLength, IsString } from "class-validator";



export class RegisterAuthDto{


    @IsNotEmpty()
    @IsString()
    name:string;

    @IsNotEmpty()
    @IsString()
    lastname:string;


    @IsNotEmpty()
    @IsString()
    @IsEmail({}, {message:"El Email, no es valido"})
    email:string;

    @IsNotEmpty()
    @IsString()
    phone:string;

    @IsNotEmpty()
    @IsString()
    @MinLength(6,{message:"Minimo 6 caracteres"})
    password:string;


}