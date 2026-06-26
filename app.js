import express from "express";
const app = express();
const PORT = 3000; 

app.use(express.json());

app.listen(PORT, () => {
    console.log(`Servidor base listo http://localhost:${PORT}`);
});