const multer = require("multer");
const ApiError = require("../utils/ApiError");
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (!["application/pdf", "image/jpeg", "image/png"].includes(file.mimetype))
      return cb(new ApiError(400, "Unsupported file type"));
    cb(null, true);
  },
});
module.exports = upload;
