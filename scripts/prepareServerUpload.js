import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");
const UPLOAD_DIR = path.join(ROOT_DIR, "server-upload");

// Clean previous server-upload folder
if (fs.existsSync(UPLOAD_DIR)) {
  fs.rmSync(UPLOAD_DIR, { recursive: true, force: true });
}
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const copyItem = (relativePath, optional = false) => {
  const src = path.join(ROOT_DIR, relativePath);
  const dest = path.join(UPLOAD_DIR, relativePath);
  if (!fs.existsSync(src)) {
    if (!optional) {
      throw new Error(`Missing required build artifact: ${relativePath}`);
    }
    return;
  }
  fs.cpSync(src, dest, { recursive: true });
};

copyItem("dist");
copyItem("server");
copyItem("package.json");
copyItem("package-lock.json", true);
copyItem(".env", true);

console.log(`Server upload bundle created at: ${UPLOAD_DIR}`);
