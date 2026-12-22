module.exports = (err, req, res, next) => {
  const status =
    err.statusCode ||
    (err.name === "ValidationError" ? 400 : err.code === 11000 ? 409 : 500);
  res
    .status(status)
    .json({
      success: false,
      message: status === 500 ? "Internal server error" : err.message,
      errors: err.errors || [],
    });
};
