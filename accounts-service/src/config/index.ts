interface Config {
    SERVICE_NAME: string,
    PORT: Number, 
    MYSQL_HOST: string,
    MYSQL_USERNAME: string, 
    MYSQL_PASSWORD: string, 
    MYSQL_DB: string, 
    MYSQL_PORT: number, 
    REDIS_URL: string, 
    KAFKA_BROKER: string,
    JWT_SECRET: string, 
    JWT_SECRET_EXPIRES_IN: string,
    LOG_LEVEL: string, 
    ALLOWED_ORIGINS: string
}

export const config: Config = {
    SERVICE_NAME: require('./../../package.json').name,
    PORT: Number(process.env.PORT) || 3001,
    MYSQL_HOST: process.env.MYSQL_HOST || 'localhost',
    MYSQL_USERNAME: String(process.env.MYSQL_USERNAME),
    MYSQL_PASSWORD: String(process.env.MYSQL_PASSWORD),
    MYSQL_DB: String(process.env.MYSQL_DB),
    MYSQL_PORT: Number(process.env.MYSQL_PORT) || 3306,
    REDIS_URL: process.env.REDIS_URL || 'redis://localhost:6379',
    KAFKA_BROKER: process.env.KAFKA_BROKER || 'localhost:9092',
    JWT_SECRET: process.env.JWT_SECRET || 'default-jwt-secret',
    JWT_SECRET_EXPIRES_IN: process.env.JWT_SECRET_EXPIRES_IN || '24h',
    LOG_LEVEL: process.env.LOG_LEVEL || 'info',
    ALLOWED_ORIGINS: process.env.ALLOWED_ORIGINS || 'http://localhost:3000'
}