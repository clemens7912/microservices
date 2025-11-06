import { Column, CreateDateColumn, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "./user.entity";

@Entity()
export class Credential {
    @PrimaryGeneratedColumn()
    declare id: number;

    @Column({unique: true})
    declare email: string;

    @Column({name: 'password_hash'})
    declare passwordHash: string; 

    @OneToOne(() => User, (user) => user.credential, {cascade: true})
    @JoinColumn({name: 'user_id'})
    declare user: User;

    @CreateDateColumn({name: 'created_at'})
    declare createdAt: Date;

    @CreateDateColumn({name: 'updated_at'})
    declare updatedAt: Date;
}