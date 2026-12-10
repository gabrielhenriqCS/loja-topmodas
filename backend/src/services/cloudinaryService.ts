import cloudinary from "../config/cloudinary"


interface UploadImageResult {
    url: string
    publicId: string
    format: string
}

export function uploadImage(file: Express.Multer.File): Promise<UploadImageResult> {
    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
            {
                folder: "top-modas/produtos",
                resource_type: "image",
            },
            (error, result) => {
                if (error) {
                    return reject(error)
                }
                if (!result) {
                    return reject(new Error("Cloudinary não retornou os dados da imagens"))
                }
                resolve({
                    url: result.secure_url,
                    publicId: result.public_id,
                    format: result.format,
                })
            }
        )
        uploadStream.end(file.buffer)
    })
}