import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from './entity/product.entity';
import { Repository } from 'typeorm';
import { CreateProductDto } from './dto/product.dto';

@Injectable()
export class ProductService {
    constructor(
        @InjectRepository(Product)
        private prodRepo:Repository<Product>
    ) {};

    async create(dto:CreateProductDto):Promise<Product>{
        const product=this.prodRepo.create(dto);
        return this.prodRepo.save(product);
    }

    async findAll():Promise<Product[]>{
        return this.prodRepo.find();
    }
}
