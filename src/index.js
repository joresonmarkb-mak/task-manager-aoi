import dotenv from 'dotenv';
import connectdb from './config/database.js';
import app from './app.js'


dotenv.config({path: './.env'});

const startServer = async () => {
    try {
        await connectdb();
        app.listen(process.env.PORT || 8000, ()=>{
            console.log(`Server running on port ${process.env.PORT || 8000}`);
        });
    } catch (error) {
        console.log("MongoDB connection failed",error)
    }
}
startServer();