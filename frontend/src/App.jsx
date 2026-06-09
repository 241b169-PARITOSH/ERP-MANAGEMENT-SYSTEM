import React from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';

function App() {
  // Directly check the browser storage locker right when the app loads
  const token = localStorage.getItem('token');

  return (
    <>
      {token ? <Dashboard /> : <Login />}
    </>
  );
}

export default App;