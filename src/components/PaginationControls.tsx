import React from 'react';

interface PaginationControlsProps {
  currentPage: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  onNextPage: () => void;
  onPreviousPage: () => void;
  isLoading: boolean;
}

export const PaginationControls: React.FC<PaginationControlsProps> = ({
  currentPage,
  totalPages,
  hasNextPage,
  hasPreviousPage,
  onNextPage,
  onPreviousPage,
  isLoading
}) => {
  return (
    <div className="pagination">
      <button 
        className="btn" 
        onClick={onPreviousPage} 
        disabled={!hasPreviousPage || isLoading}
      >
        <span>←</span> Previous
      </button>
      
      <span className="page-info">
        Page {currentPage} of {totalPages}
      </span>
      
      <button 
        className="btn" 
        onClick={onNextPage} 
        disabled={!hasNextPage || isLoading}
      >
        Next <span>→</span>
      </button>
    </div>
  );
};
