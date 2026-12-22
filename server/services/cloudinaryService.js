const cloudinary = require("../config/cloudinary");
exports.uploadBuffer = (buffer, folder = "workora") =>
  new Promise((resolve, reject) => {
    if (!cloudinary.config().cloud_name)
      return reject(new Error("Cloudinary is not configured"));
    const stream = cloudinary.uploader.upload_stream(
      { folder, resource_type: "auto" },
      (e, result) => (e ? reject(e) : resolve(result)),
    );
    stream.end(buffer);
  });
exports.remove = (publicId) => cloudinary.uploader.destroy(publicId);
