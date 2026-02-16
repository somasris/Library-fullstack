import express from 'express';
import cors from 'cors';
import bookRoutes from './Routes/bookRoutes.js';
import db from '../Backend/Config/db.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/',bookRoutes);

const PORT=3000;
app.listen(PORT, ()=> {
    console.log(`Backend listening at http://localhost:${PORT}`);
});