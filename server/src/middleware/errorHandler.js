
function errorHandler(err, req, res, next) {
  console.error(err);

  // Handle invalid JSON
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({
      message: "Invalid JSON request body."
    });
  }

  // Handle other server errors
  return res.status(500).json({
    message: "Internal server error."
  });
}

module.exports = errorHandler;
