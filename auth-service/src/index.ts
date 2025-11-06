import express, { Request, Response } from 'express';


const app = express()

app.get('/api/v1/auth/prueba', (req: Request, res: Response) => {
    res.status(200).json({message: 'Hello from the auth service prueba'});
});

app.get('/api/v1/auth', (req: Request, res: Response) => {
    res.status(200).json({message: 'Hello from the auth service'});
});

const startServer = () => {
    try{
        app.listen(process.env.PORT, () => {
            console.log(`Auth service running on port ${process.env.PORT}`);
        })
    }catch(error) {
        console.log(`Failed to start auth service server: `, error);
        process.exit(1);
    }
}

startServer();