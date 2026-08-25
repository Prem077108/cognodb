import express from 'express';
import cors from 'cors';
import { config } from './config/env.js';
import graphRoutes from './routes/graphRoutes.js';
import companyRoutes from './routes/companyRoutes.js';

const app = express();
app.use(cors());
app.use(express.json());
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api', graphRoutes);
app.use('/api', companyRoutes);

app.listen(config.port, () => {
    console.log(`Skill graph API listening on port ${config.port}`);
});
