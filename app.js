require('dotenv').config();
const express = require('express');
const cors = require('cors'); // Додано cors для безпеки
const connectDB = require('./config/database');
const postRoutes = require('./routes/postRoutes');
const commentRoutes = require('./routes/commentRoutes');

const app = express();

// Підключення БД
connectDB();

app.use(cors());
app.use(express.json());

// Мідлвара для логування запитів у термінал
app.use((req, res, next) => {
    console.log(`[${new Date().toLocaleString()}] ${req.method} запит на ${req.url}`);
    next();
});

// Маршрути
app.use('/api/posts', postRoutes);
app.use('/api/comments', commentRoutes);

app.get('/', (req, res) => {
    res.json({
        message: 'API для роботи з постами та коментарями',
        endpoints: { posts: '/api/posts', comments: '/api/comments' }
    });
});

app.use((req, res) => {
    res.status(404).json({ message: 'Маршрут не знайдено' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Сервер запущено на порту ${PORT}`));