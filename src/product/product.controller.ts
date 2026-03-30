import { Body, Controller, Get, Post, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { ProductService } from './product.service';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { CreateProductDto } from './dto/product.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

@Controller('products')
export class ProductController {
    constructor(private prodService:ProductService){};

    @UseGuards(JwtAuthGuard,RolesGuard)
    @Roles('admin')
    @UseInterceptors(FileInterceptor('image', {
        storage: diskStorage({
            destination: './uploads',
            filename: (req, file, cb) => {
                const randomName = Array(32).fill(null).map(() => (Math.round(Math.random() * 16)).toString(16)).join('');
                cb(null, `${randomName}${extname(file.originalname)}`);
            }
        })
    }))
    @Post()
    create(@Body() dto:CreateProductDto,@UploadedFile() file:Express.Multer.File){
        if(file){
            dto.image = `/uploads/${file.filename}`;
        }
        return this.prodService.create(dto);
    }

    @Get()
    findAll(){
        return this.prodService.findAll();
    }
}
