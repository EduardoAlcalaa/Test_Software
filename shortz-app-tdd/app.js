const express = require('express');
const app = express();

const userRoutes = require('./routes/userRoutes');
const recipeRoutes = require('./routes/recipeRoutes');
const commentRoutes = require('./routes/commentRoutes');

app.use(express.json());

app.use('/users', userRoutes);
app.use('/recipes', recipeRoutes);
app.use('/comments', commentRoutes);

const favoriteRoutes = require('./routes/favoriteRoutes');

app.use('/favorites', favoriteRoutes);

module.exports = app;