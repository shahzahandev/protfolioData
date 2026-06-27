require('dotenv').config();
const express = require('express');
const app = express();
const cors = require('cors')
const { dbConnection } = require('./utils/dbConnection');
const clientRoutes = require('./routes/clientRoutes')

// Middleware
app.use(express.json());
app.use(cors());
app.use('/api/client', clientRoutes);


// MongoDB connection
dbConnection();

// Server Running
const port = process.env.PORT || 5000
app.listen(port, ()=> {
    console.log(`Server is running on port ${port}`);
})