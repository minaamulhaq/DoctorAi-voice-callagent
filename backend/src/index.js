import dotenv from "dotenv"
import { app } from "./app.js";
import { connectDB } from "./db/connectDB.js"
dotenv.config({
    path: './.env'
});

const port = process.env.PORT;

app.get('/', (req, res) => {
    res.send('Hello World!')
})
connectDB().then(() => {
    app.listen(port, () => {
        console.log(`Example app listening on port ${port}`)
    })
}).catch((err) => {
    console.log(err);
})
