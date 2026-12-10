import path from "path";
import  multer, { FileFilterCallback }  from 'multer';
import { Request } from "express";



const fileFilter = (req: Request, file: Express.Multer.File, cb: FileFilterCallback) => {
    // Correção: separe extensões (com ponto) de mimetypes
    const allowedExtensions = [".jpeg", ".jpg", ".png", ".webp"];
    const allowedMimetypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

    const extname = allowedExtensions.includes(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedMimetypes.includes(file.mimetype);

    if (extname && mimetype) {
        return cb(null, true);
    }
    return cb(new Error("Apenas arquivos de imagem (JPEG, JPG, PNG, WEBP) são permitidos!"));
};

export const upload = multer({
    storage: multer.memoryStorage(),
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 10,
    },
});
