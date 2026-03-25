import express from "express";
import dotenv from "dotenv";
import expressLayouts from "express-ejs-layouts";
import cookieParser from "cookie-parser";
import path from "path";
import { fileURLToPath } from "url";

import puzzleRoutes from "./routes/puzzleRoutes.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(expressLayouts);
app.set("layout", "layout");


app.use(express.static(path.join(__dirname, "../public")));

app.get("/robots.txt", (req, res) => {
    res.type("text/plain");
    res.send("User-agent: *\nDisallow: /the-crypto-chamber\n# Poziom 4: Ukryte na widoku.");
});

app.use("/", puzzleRoutes);

app.use((req, res) => {
    res.status(404).render("404", { title: "404" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Investigation active at: http://localhost:${PORT}`);
});
