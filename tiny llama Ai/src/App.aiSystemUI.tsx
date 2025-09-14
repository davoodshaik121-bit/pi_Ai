import React from 'react';
import AISystemDashboard from './AISystemDashboard';

const App: React.FC = () => {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <AISystemDashboard
        apiBaseUrl="http://localhost:8000"
        theme="light"
        defaultTab="chat"
        enableRealTimeUpdates={true}
        enableThemeToggle={true}
      />
    </div>
  );
};

export default App;