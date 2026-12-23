import "dotenv/config";
import app from "./app.js";
import { connectDB } from "./db.js";

const port = Number(process.env.PORT) || 3001;

await connectDB();

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});