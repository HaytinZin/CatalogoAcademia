import express from "express";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import { authenticate } from "../utils/jwt.js";

const router = express.Router();

// Corrige __dirname no ambiente ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Agora o caminho do upload vai para fora do src/
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, "../../uploads")); // muda daqui
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    const name = path
      .basename(file.originalname, ext)
      .replace(/[^a-z0-9]/gi, "_");
    cb(null, `${Date.now()}-${name}${ext}`);
  },
});

const upload = multer({ storage });

// POST /upload - protegida, retorna { url }
router.post("/", authenticate, upload.single("image"), (req, res) => {
  console.log("➡️  Rota /upload foi chamada!");
  console.log("Token recebido:", req.headers.authorization);
  console.log("Arquivo recebido:", req.file?.path);

  if (!req.file) {
    console.log("❌ Nenhum arquivo chegou ao multer!");
    return res.status(400).json({ message: "Arquivo não enviado" });
  }

  // monta a URL acessível
  const fileUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
  console.log("✅ Upload bem-sucedido:", fileUrl);

  return res.status(201).json({ url: fileUrl });
});

export default router;