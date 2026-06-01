export function getHttpErrorMessage(error) {
  if (error.code === 'ERR_CANCELED') {
    return 'Request was canceled.';
  }

  if (error.code === 'ECONNABORTED') {
    return 'Connection timeout. Please check your internet speeds.';
  }

  if (!error.response) {
    return 'Network error. Unable to reach the server.';
  }

  const status = error.response.status;

  switch (status) {
    case 204:
      return "No content available.";
    case 400:
      return "Bad request. Please check your data.";
    case 401:
      return "Unauthorized request.";
    case 403:
      return "Access denied.";
    case 404:
      return "Resource not found.";
    case 405:
      return "Method not allowed.";
    case 408:
      return "Request timeout. The server took too long to respond.";
    case 409:
      return "Conflict detected. The resource might already exist.";
    case 413:
      return "Payload too large. The uploaded file size exceeds the limit.";
    case 415:
      return "Unsupported media type. Please check the file format.";
    case 422:
      return "Unprocessable entity. Validation failed.";
    // ------------------------------
    case 429:
      return "Too many requests. Please try again later.";

    // --- (5XX) ---
    case 500:
      return "Internal server error. Please try again later.";
    case 502:
      return "Bad gateway. The server received an invalid response.";
    case 503:
      return "Service unavailable. The server is temporarily down.";
    case 504:
      return "Gateway timeout. The upstream server timed out.";
    // ---------------------------------

    default:
      return "Something went wrong. Please try again.";
  }
}
