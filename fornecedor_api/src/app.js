import express from 'express';
import fornecedorRoutes from './routes/fornecedor.routes.js';

const app = express();

app.use(express.json());
app.use('/fornecedores', fornecedorRoutes);

export default app;
