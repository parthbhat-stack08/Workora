const ApiError = require("../utils/ApiError");
module.exports = (req, res, next) => {
  if (typeof req.params.jobId !== "string" || !req.params.jobId)
    return next(new ApiError(400, "Job id required"));
  if (req.body?.coverLetter && req.body.coverLetter.length > 5000)
    return next(new ApiError(400, "Cover letter is too long"));
  next();
};
