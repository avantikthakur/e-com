import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('products')
export class Product {
    @PrimaryGeneratedColumn()
    id:number;

    @Column()
    name:string;

    @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
    price:number;

    @Column()
    description:string;

    @Column()   
    category:string;

    @Column({ nullable: true })
    image:string;

    @Column({ type: 'jsonb', default: { rate: 0, count: 0 } })
    rating: {
        rate: number;
        count: number;
    };

    @CreateDateColumn()
    createdAt:Date;
}
