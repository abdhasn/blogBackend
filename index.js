const express = require('express');
const app = express();
const blogRoutes = require('./routes/blogRoutes');
const { PORT } = require('./config/server');
const logger = require('./middlewares/logger');


app.use(express.json());
app.use(logger);

// Routes
app.use('/api/blogs', blogRoutes);

// Default route
app.get('/', (req, res) => {
    res.send('Welcome to Blog API');
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
