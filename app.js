const express = require('express');
const connectDB = require('./config/db');
const app = express();

const UserRouter = require('./routes/userRoutes');
const ServiceRouter = require('./routes/serviceRoute');
const bodyParser = require('body-parser');
const carRouter = require('./routes/carRoute');

app.use(bodyParser.json());
app.use(express.json());
app.use('/api/users', UserRouter);
app.use('/api/services', ServiceRouter);
app.use('/api/cars', carRouter);

connectDB();
app.listen(3000, () => {
    console.log("Project run on port 3000");
});

