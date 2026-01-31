import express from 'express';
import dotenv from 'dotenv';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use('/users', require('./routes/user.routes.js'));
app.use('/trip', require('./routes/trip.routes.js'));
app.use('/auth', require('./routes/vehicle.routes.js'));

app.get('/', (req,res)=>{
    res.status(404).send("This request is not found")
})


app.listen(PORT, ()=>{
    console.log("server is running")
})