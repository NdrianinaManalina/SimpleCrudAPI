import express from 'express';
import mongoose from 'mongoose';
import { User } from './models/user.model.js';
import UserRoute from './routes/user.route.js';
// const userRoutes = require('./routes/user.route.js');

const app = express()

app.use(express.json())
app.use(express.urlencoded({extended: false}))

//middleware

//routes
app.use("/api/users", UserRoute)

app.get('/', (req, res) => {
  res.send('Hello from Node API')
});

mongoose.connect("mongodb+srv://ndrianina:HnYxLnnXooOIeAq3@cluster0.kv49vef.mongodb.net/Node-API?appName=Cluster0")
.then(() => {
    console.log("Connected to the database");
    app.listen(3000, () => {
        console.log('Server is running on http://localhost:3000')
    });
})
.catch(() => {
    console.log("Connection Failed")
});