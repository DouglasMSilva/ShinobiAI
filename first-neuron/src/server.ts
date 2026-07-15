import express from "express";
import cors from "cors";
import questionRoutes from './routes/questionRoutes';
import shinobiRoutes from './routes/shinobiRoutes';

const app = express();
const PORT = 3000;

app.use(cors()); // Permite a comunicação do seu app React Native/Web com a API
app.use(express.json());// Habilita o Express a ler requisições com o corpo em formato JSON

// Injeção dos endpoints na rota base '/api/shinobis'
app.use('/api/shinobis', shinobiRoutes);

app.use('/api/questions', questionRoutes);


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});