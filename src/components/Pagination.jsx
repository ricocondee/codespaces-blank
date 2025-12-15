
import styles from '../styles/Pagination.module.css';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  const renderPageNumbers = () => {
    const pageNumbers = [];
    const maxVisiblePages = 5; // Maximum number of page buttons to show
    
    if (totalPages <= maxVisiblePages) {
      // Show all pages if total is small
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(
          <button
            key={i}
            onClick={() => onPageChange(i)}
            className={`${styles.pageNumber} ${currentPage === i ? styles.active : ''}`}
          >
            {i}
          </button>
        );
      }
    } else {
      // Show limited pages with ellipsis for large page counts
      const startPage = Math.max(1, currentPage - 2);
      const endPage = Math.min(totalPages, currentPage + 2);
      
      // Always show first page
      if (startPage > 1) {
        pageNumbers.push(
          <button
            key={1}
            onClick={() => onPageChange(1)}
            className={`${styles.pageNumber} ${currentPage === 1 ? styles.active : ''}`}
          >
            1
          </button>
        );
        if (startPage > 2) {
          pageNumbers.push(
            <span key="start-ellipsis" className={styles.ellipsis}>...</span>
          );
        }
      }
      
      // Show pages around current page
      for (let i = startPage; i <= endPage; i++) {
        pageNumbers.push(
          <button
            key={i}
            onClick={() => onPageChange(i)}
            className={`${styles.pageNumber} ${currentPage === i ? styles.active : ''}`}
          >
            {i}
          </button>
        );
      }
      
      // Always show last page
      if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
          pageNumbers.push(
            <span key="end-ellipsis" className={styles.ellipsis}>...</span>
          );
        }
        pageNumbers.push(
          <button
            key={totalPages}
            onClick={() => onPageChange(totalPages)}
            className={`${styles.pageNumber} ${currentPage === totalPages ? styles.active : ''}`}
          >
            {totalPages}
          </button>
        );
      }
    }
    
    return pageNumbers;
  };

  return (
    <div className={styles.pagination}>
      <button onClick={handlePrevious} disabled={currentPage === 1} className={styles.navButton}>
        Anterior
      </button>
      {renderPageNumbers()}
      <button onClick={handleNext} disabled={currentPage === totalPages} className={styles.navButton}>
        Siguiente
      </button>
    </div>
  );
};

export default Pagination;
