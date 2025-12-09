import express, { json } from 'express';

const app = express();
const PORT = 3000;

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