import React from 'react';
import DeleteAccount from './DeleteAccount.jsx';

// Simple test component to verify DeleteAccount works
const DeleteAccountTest = () => {
  return (
    <div className="container mt-4">
      <h2>DeleteAccount Component Test</h2>
      <div className="card">
        <div className="card-body">
          <DeleteAccount />
        </div>
      </div>
    </div>
  );
};

export default DeleteAccountTest;
