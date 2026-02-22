/**
 * Extract user-friendly error message from API error response
 */
export function getErrorMessage(err) {
  if (!err) return 'Something went wrong';
  const msg = err.response?.data?.message;
  if (msg) return msg;
  if (typeof err.response?.data === 'string') return err.response.data;
  if (err.response?.data?.errors) {
    return Object.values(err.response.data.errors).flat().join(', ') || 'Validation failed';
  }
  if (err.code === 'ERR_NETWORK') return 'Network error. Check if the backend is running.';
  if (err.response?.status === 401) return 'Session expired. Please log in again.';
  if (err.response?.status === 403) return 'Access denied.';
  if (err.response?.status >= 500) return 'Server error. Please try again later.';
  return err.message || 'Something went wrong';
}
