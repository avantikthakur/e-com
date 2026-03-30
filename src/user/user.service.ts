import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entity/user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User)
        private userRepo:Repository<User>,
    ) {};

    async create(email:string,password:string):Promise<User>{
        const existing=await this.userRepo.findOne({where:{email}});

        if(existing){
            throw new ConflictException('Email already in use');
        }

        const hashedPassoword=await bcrypt.hash(password,10);

        const user=this.userRepo.create({email,password:hashedPassoword});

        return this.userRepo.save(user);
    }

    async findByEmail(email:string):Promise<User | null>{
        return this.userRepo.findOne({where:{email}});
    }
}
