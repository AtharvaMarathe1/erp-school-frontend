/**
 * Format a date string to a readable format
 */
export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

/**
 * Format date to input-compatible format (YYYY-MM-DD)
 */
export const formatDateForInput = (dateStr) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toISOString().split('T')[0];
};

/**
 * Get initials from a name
 */
export const getInitials = (name) => {
  if (!name) return '?';
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

/**
 * Get status color class
 */
export const getStatusColor = (status) => {
  const colors = {
    active: 'badge-success',
    approved: 'badge-success',
    passed: 'badge-success',
    live: 'badge-success',
    pending: 'badge-warning',
    suspended: 'badge-danger',
    failed: 'badge-danger',
    rejected: 'badge-danger',
    withdrawn: 'badge-muted',
    graduated: 'badge-info',
  };
  return colors[status?.toLowerCase()] || 'badge-muted';
};

/**
 * Truncate text to a max length
 */
export const truncate = (text, maxLength = 50) => {
  if (!text) return '';
  return text.length > maxLength ? text.slice(0, maxLength) + '…' : text;
};

/**
 * Get student/teacher status from boolean flags
 */
export const getUserStatus = (user) => {
  if (user.isWithdrawn) return 'Withdrawn';
  if (user.isSuspended) return 'Suspended';
  if (user.isGraduated) return 'Graduated';
  return 'Active';
};
