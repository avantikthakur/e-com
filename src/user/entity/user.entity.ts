import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";


@Entity('users')
export class User {
    @PrimaryGeneratedColumn('uuid')
    id:string

    @Column()
    email:string;

    @Column()
    password:string;

    @Column({default:'user'})
    role:string

    @CreateDateColumn()
    createdAt:Date;
}