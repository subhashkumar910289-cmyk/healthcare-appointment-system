import React from 'react';

function Spinner({ size = 'md', label = 'Loading...' }) {
  const sizes = { sm: 'h-5 w-5', md: 'h-8 w-8', lg: 'h-12 w-12' };
  return (
    <div className="flex items-center justify-center" role="status" aria-label={label}>
      <div className={`${sizes[size]} animate-spin rounded-full border-4 border-blue-200 border-t-blue-600`} />
      <span className="sr-only">{label}</span>
    </div>
  );
}

export default Spinner;
