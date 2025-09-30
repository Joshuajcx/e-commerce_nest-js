import { IsEmail, isEmail, IsNotEmpty, isNotEmpty,
     IsString, isString, MinLength, minLength } from "class-validator";

export class RegisterAuthDto{
   
    @IsNotEmpty({ message: 'El nombre es obligatorio'})
    @IsString()
    name:string;

    @IsNotEmpty({ message: 'El apellido es obligatorio' })
    @IsString()
    lastname:string;

    @IsNotEmpty({ message: 'El email es obligatorio' })
    @IsString()
    @IsEmail({},{message: 'El email, no es válido'})
    email:string;
   
    @IsNotEmpty({ message: 'El teléfono es obligatorio' })
    @IsString()
    phone:string;
   
    @IsNotEmpty({ message: 'La contraseña es obligatoria' })
    @IsString()
    @MinLength(6,{message:"Minimo 6 caracteres"})
    password:string;
   


}