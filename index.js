import { configDotenv } from "dotenv";
import express from "express";
import connectToMongoDB from "./database/db.js";
import router from "./routes/recipe-router.js";
configDotenv();

const app = express();
const port = process.env.PORT;
app.use(express.json());

connectToMongoDB();
app.use("/api/recipes", router);

app.get("/", (req, res) => res.send("Hello World From express!"));
app.listen(port, () => console.log(`Example app listening on port ${port}!`));
