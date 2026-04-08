import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import aprendizRoutes from './routes/aprendiz.routes.js'

const app = express();

app.use(cors({
    origin: 'http://localhost:5173'
}));
app.use(morgan('dev'));
app.use(express.json());

app.use('/api/aprendices', aprendizRoutes);

app.get('/health', (req, res) => res.json({ ok: true, serice: 'aprendices.api'}))

export default app;