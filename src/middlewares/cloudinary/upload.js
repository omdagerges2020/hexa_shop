const cloudinary = require('../../utils/cloudinary/cloudinaryconfig');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const multer = require('multer');

const storage = new  CloudinaryStorage({
    cloudinary,
    params: {
        folder: "hexa_shop",
        allowed_formates: ["jpg", "png", "svg", "jpeg"]
    }
});

const upload = multer({storage});

module.exports = upload;