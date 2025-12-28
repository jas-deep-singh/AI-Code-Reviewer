import app from "./src/app.js";
import dotenv from "dotenv";

dotenv.config();

const port = process.env.PORT || 8000;

app.listen(port, () => {
    console.log(`Server is listening on port http://localhost:${port}`);
});