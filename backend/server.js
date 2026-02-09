const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');


dotenv.config();

connectDB();

const app = express();


app.use(express.json());


// CORS configuration
app.use(cors({
  origin: ['http://localhost:3000', 'https://*.onrender.com'],
  credentials: true
}));

// Serve static files from Frontend folder
app.use(express.static(path.join(__dirname, '../Frontend')));
app.use('/css', express.static(path.join(__dirname, '../css')));
app.use('/img', express.static(path.join(__dirname, '../img')));


app.use('/api/auth', require('./routes/auth'));
app.use('/api/profiles', require('./routes/profiles'));
app.use('/api/matches', require('./routes/matches'));


app.get('/', (req, res) => {
  res.json({ message: 'AITU Love API is running!' });
});


app.use(errorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
