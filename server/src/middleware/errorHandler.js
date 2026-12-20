export function notFound(request, response) {
  response.status(404).json({ message: `Route not found: ${request.method} ${request.originalUrl}` });
}

export function errorHandler(error, request, response, _next) {
  const statusCode = error.statusCode || (error.name === "ValidationError" ? 400 : 500);
  const errors = {};

  if (error.name === "ValidationError") {
    for (const [field, detail] of Object.entries(error.errors)) {
      errors[field] = detail.message;
    }
  }

  console.error(`[${new Date().toISOString()}] ${error.message}`);
  response.status(statusCode).json({
    message: statusCode === 500 ? "Something went wrong on the server" : error.message,
    ...(Object.keys(errors).length ? { errors } : {})
  });
}
