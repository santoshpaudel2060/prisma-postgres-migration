import express from "express";
import dotenv from "dotenv";
import routes from "./routes/index.js";
dotenv.config();
const app = express();

const PORT = process.env.PORT || 3000;
// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//  Route file
app.use(routes);

app.listen(PORT, () => console.log(`server is running on port ${PORT}`));
