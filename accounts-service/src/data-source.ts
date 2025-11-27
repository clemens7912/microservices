import { DataSource } from "typeorm";
import { config } from "./config";
import { Account } from "./entity/account.entity";


export const AppDataSource = new DataSource({
    type: 'mysql',
    host: config.MYSQL_HOST,
    port: +config.MYSQL_PORT,
    username: config.MYSQL_USERNAME,
    password: config.MYSQL_PASSWORD,
    database: config.MYSQL_DB,
    synchronize: true, 
    logging: false, 
    entities: [Account]
});