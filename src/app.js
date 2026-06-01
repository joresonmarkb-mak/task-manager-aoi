import express from 'express';
import authRoutes from './routes/auth.routes.js'
import projectRoutes from './routes/project.routes.js'
import taskRoutes from './routes/task.routes.js';

const app = express();
app.use(express.json());

app.use('/api/auth',authRoutes);
app.use('/api/project',projectRoutes);
app.use('/api/task',taskRoutes);

export default app;