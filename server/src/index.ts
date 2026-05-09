import cors from 'cors';
import 'dotenv/config';
import express from 'express';
import router from "./routes/auth.js";

//initiliaze express and port
const app = express();
const port = process.env.PORT;

//dynamic CORS
app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}))

//json parsing middleware
app.use(express.json());

//register routes
app.use('/api/auth', router)

app.get('/', (req, res) => {
    res.send('Hello World!')
});

app.listen(port, () => {
    console.log(`App listening on ${port}`)
});