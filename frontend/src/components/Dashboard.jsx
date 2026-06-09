import React from 'react';

function Dashboard() {
  const handleLogout = () => {
    // Clear the secure pass from the browser locker
    localStorage.removeItem('token');
    // Refresh to send the user straight back to the login wall
    window.location.reload();
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'sans-serif', backgroundColor: '#f3f4f6' }}>
      
      {/* SIDEBAR */}
      <div style={{ width: '260px', backgroundColor: '#1f2937', color: '#ffffff', padding: '20px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '30px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          ⚡ ERP Admin
        </h2>
        <nav style={{ display: 'flex', flexDirection: 'col', gap: '15px' }}>
          <div style={{ padding: '10px', backgroundColor: '#374151', borderRadius: '6px', cursor: 'pointer' }}>📊 Dashboard Overview</div>
          <div style={{ padding: '10px', borderRadius: '6px', cursor: 'pointer', color: '#9ca3af' }}>👥 Employee Registry</div>
          <div style={{ padding: '10px', borderRadius: '6px', cursor: 'pointer', color: '#9ca3af' }}>📦 Inventory Control</div>
          <div style={{ padding: '10px', borderRadius: '6px', cursor: 'pointer', color: '#9ca3af' }}>⚙️ System Settings</div>
        </nav>
      </div>

      {/* MAIN CONTENT AREA */}
      <div style={{ flex: 1, padding: '40px' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
          <div>
            <h1 style={{ fontSize: '28px', fontWeight: 'bold', color: '#111827' }}>System Overview</h1>
            <p style={{ color: '#6b7280' }}>Welcome back, administrator. Here is your operational status.</p>
          </div>
          <button 
            onClick={handleLogout}
            style={{ padding: '10px 20px', backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}
          >
            Log Out
          </button>
        </header>

        {/* METRIC CARDS GRID */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
          <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <h3 style={{ color: '#6b7280', fontSize: '14px', textTransform: 'uppercase', fontWeight: 'bold' }}>Active Employees</h3>
            <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#111827', marginTop: '8px' }}>142</p>
          </div>
          <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <h3 style={{ color: '#6b7280', fontSize: '14px', textTransform: 'uppercase', fontWeight: 'bold' }}>System Status</h3>
            <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#10b981', marginTop: '8px' }}>Operational</p>
          </div>
          <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <h3 style={{ color: '#6b7280', fontSize: '14px', textTransform: 'uppercase', fontWeight: 'bold' }}>Database Server</h3>
            <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#3b82f6', marginTop: '8px' }}>Connected</p>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Dashboard;