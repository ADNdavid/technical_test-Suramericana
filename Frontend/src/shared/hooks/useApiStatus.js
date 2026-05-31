export function useApiStatus(status, error) {
  if (status === 'loading') {
    return 'Loading...';
  }

  if (status === 'error') {
    return error?.friendlyMessage || 'Unable to fetch data.';
  }

  return 'Ready';
}
