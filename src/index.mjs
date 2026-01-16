import express from "express";
import { execFile } from "child_process";
import path from "path";
import { fileURLToPath } from "url";
import { checkNetwork } from "./utils/checkNetwork.mjs";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(path.dirname(__dirname), "public")));

const PORT = 3000;

app.listen(PORT, "0.0.0.0", execFile(
    "hostname", ["-I"], (err, stdout) => {
        if (err) return console.error(err)

        const [IP] = stdout.match(/^\S+/);

        execFile("xdg-open", [`http://${IP}:${PORT}`])

        console.log(`Local on http://localhost:${PORT}`);

        if (checkNetwork()) return console.log(`Network on http://${IP}:${PORT}`);
    })
);