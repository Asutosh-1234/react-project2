import React, { useState, useEffect } from 'react';
import { UserList } from './components/UserList';
import { PaginationControls } from './components/PaginationControls';
import { ApiResponse, PaginatedData } from './types/user';

const App: React.FC = () => {
  const [paginatedData, setPaginatedData] = useState<PaginatedData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState<number>(1);
  const limit = 10;

  useEffect(() => {
    const fetchUsers = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        const url = `https://api.freeapi.app/api/v1/public/randomusers?page=${page}&limit=${limit}`;
        const options = { method: 'GET', headers: { accept: 'application/json' } };
        
        const response = await fetch(url, options);
        
        if (!response.ok) {
          throw new Error('Failed to fetch data from the server');
        }
        
        const result: ApiResponse = await response.json();
        
        if (result.success) {
          setPaginatedData(result.data);
        } else {
          throw new Error(result.message || 'Error fetching users');
        }
      } catch (err) {
        console.error(err);
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
      } finally {
        setIsLoading(false);
      }
    };

    fetchUsers();
  }, [page]);

  const handleNextPage = () => {
    if (paginatedData?.nextPage) {
      setPage((prev) => prev + 1);
    }
  };

  const handlePreviousPage = () => {
    if (paginatedData?.previousPage) {
      setPage((prev) => prev - 1);
    }
  };

  return (
    <div className="container">
      <h1 className="page-title">User Directory</h1>
      
      {error && (
        <div className="state-message">
          <h3 className="error-text">Error</h3>
          <p>{error}</p>
          <button className="btn" onClick={() => setPage(page)} style={{marginTop: '1rem', margin: 'auto'}}>
            Try Again
          </button>
        </div>
      )}
      
      {!error && (
        <>
          <UserList 
            users={paginatedData?.data || []} 
            isLoading={isLoading} 
            skeletonCount={limit}
          />
          
          <PaginationControls 
            currentPage={page}
            totalPages={paginatedData?.totalPages || 1}
            hasNextPage={paginatedData?.nextPage || false}
            hasPreviousPage={paginatedData?.previousPage || false}
            onNextPage={handleNextPage}
            onPreviousPage={handlePreviousPage}
            isLoading={isLoading}
          />
        </>
      )}
    </div>
  );
};

export default App;
