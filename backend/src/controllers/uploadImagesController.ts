import { Request, Response } from "express";
import { uploadImage } from "../services/cloudinaryService";


export class UploadImagesController {
    async uploadImages(req: Request, res: Response): Promise<void> {
        try {
            const files = req.files as Express.Multer.File[]

            if (!files || files.length === 0) {
                res.status(400).json({ message: "Nenhuma mensagem enviada!" })
                return
            }
            const images = await Promise.all(files.map((file) => uploadImage(file)))

            if (!images) {
                res.status(500).json({ message: "Erro ao fazer upload das imagens"})
            }
            res.status(200).json({message: "Imagens enviadas com sucesso!", images})
        } catch {
            res.status(500).json({ message: "Erro ao fazer upload das imagens" })
        }
    }
}