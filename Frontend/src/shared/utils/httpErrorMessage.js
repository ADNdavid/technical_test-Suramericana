export function getHttpErrorMessage(error) {
  if (!error || !error.response) {
    return 'Something went wrong. Please try again.';
  }

  const status = error.response.status;

  switch (status) {
    case 204:
      return 'No content available.';
    case 400:
      return 'Bad request. Please check your data.';
    case 401:
      return 'Unauthorized request.';
    case 403:
      return 'Access denied.';
    case 404:
      return 'Resource not found.';
    case 429:
      return 'Too many requests. Please try again later.';
    default:
      return 'Something went wrong. Please try again.';
  }
}
