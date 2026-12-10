import { Router } from "express";
import { UploadImagesController } from "../controllers/uploadImagesController";
import { upload } from "../middlewares/upload";


const route = Router()
const uploadImagesController = new UploadImagesController()

route.post('/upload', upload.array("images", 10), (req, res) => {
    uploadImagesController.uploadImages(req, res)
})

export default route