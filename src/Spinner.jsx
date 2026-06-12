import React from 'react';

function Spinner() {
  return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '50vh' }}>
      <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
        <span className="visually-hidden">جاري التحميل...</span>
      </div>
    </div>
  );
}

export default Spinner;