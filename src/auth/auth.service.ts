import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from 'src/user/user.service';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
    constructor(
        private userSerive:UserService,
        private jwtService:JwtService,
    ) {};

    async validateUser(email:string,password:string){
        const user=await this.userSerive.findByEmail(email);

        if(!user) return null;

        const isMatch=await bcrypt.compare(password,user.password);

        if(!isMatch) return null;

       const {password:_,...result}=user;

       return result;
    }

    async login(user:any){
        const payload={email:user.email,sub:user.id,role:user.role};

        return {
            access_token:this.jwtService.sign(payload),
            user:{
                id:user.id,
                email:user.email,
                role:user.role,
            }
        };
    }

    async register(email:string,password:string){
        const user=await this.userSerive.create(email,password);

        const payload={email:user.email,sub:user.id,role:user.role};

        return {
            access_token:this.jwtService.sign(payload),
            user:{
                id:user.id,
                email:user.email,
                role:user.role,
            }
        };
    }
}
