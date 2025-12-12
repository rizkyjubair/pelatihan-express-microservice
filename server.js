import express, { json } from 'express';
import mysql from 'mysql2/promise';
import mongoose from 'mongoose';

const app = express();
const PORT = 3000;

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    database: 'mydb',
    password: 'Mysqldbpass/'
});

mongoose.connect('mongodb://localhost:27017/mydb');
const LogSchema = new mongoose.Schema({
    action: String,
    timestamp: Date
});
const LogModel = mongoose.model('Log', LogSchema);

app.post('/log', async (req, res) => {
    try {
        // Create data baru (DML Insert versi Mongo)
        await LogModel.create({ 
            action: 'User Login', 
            timestamp: new Date() 
        });
        res.send('Log saved');
    } catch (err) {
        res.status(500).send('Error saving log');
    }
});

app.get('/users', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM users');
        res.json({data : rows});
    } catch (error) {
        res.status(500).json({error: error.message})
    }
})


//Route Home
app.get('/', (req, res) => {
    res.send('Hallo dari backend');
});

//Route Login
app.post('/login', (req, res) => {
    res.send('Login Berhasil')
})

app.get('/product/:id', (req, res) => {
    const productId = req.params.id;
    res.send(`Menampilkan product ID: ${productId}`);
});

app.get('/search', (req, res) => {
    const kataKunci = req.query.keyword;
    const urutan = req.query.sort;
    res.send(`Mencari ${kataKunci} dengan urutan ${urutan}`)
});

const cekToken = (req, res, next) => {
    const token = req.headers['authorization'];
    if(token == 'rahasia123'){
        next()
    } else {
        res.status(401).send('Anda tidak boleh masuk!')
    }
}

app.get('/dashboard', cekToken, (req, res) => {
    res.send('Selamat datang di halaman Admin');
})

//Middleware agar bisa membaca JSON body
app.use(json());
app.listen(PORT, ()=> {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});