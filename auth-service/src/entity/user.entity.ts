import { Column, CreateDateColumn, Entity, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { Credential } from "./credential.entity";

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    declare id: number;

    @Column({name: 'first_name'})
    declare firstName: string;

    @Column({name: 'last_name'})
    declare lastName: string;

    @Column({unique: true})
    declare email: string;

    @OneToOne(() => Credential, (credential) => credential.user)
    declare credential: Credential;

    @CreateDateColumn({name: 'created_at'})
    declare createdAt: Date;

    @CreateDateColumn({name: 'updated_at'})
    declare updatedAt: Date;
}