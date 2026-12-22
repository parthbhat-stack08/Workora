const ApiError = require("../utils/ApiError");
module.exports = (req, res, next) => {
  const b = req.body || {};
  if (!b.title?.trim() || !b.description?.trim() || !b.company)
    return next(
      new ApiError(400, "Title, description and company are required"),
    );
  if (
    b.employmentType &&
    !["Full-time", "Part-time", "Contract", "Internship"].includes(
      b.employmentType,
    )
  )
    return next(new ApiError(400, "Invalid employment type"));
  next();
};
