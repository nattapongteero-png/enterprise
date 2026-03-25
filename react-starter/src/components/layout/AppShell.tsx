import { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

interface AppShellProps {
  children: React.ReactNode;
}

const SIDEBAR_WIDTH_EXPANDED = 260;
const SIDEBAR_WIDTH_COLLAPSED = 72;

function AppShell({ children }: AppShellProps) {
  const [collapsed, setCollapsed] = useState(false);

  const sidebarWidth = collapsed ? SIDEBAR_WIDTH_COLLAPSED : SIDEBAR_WIDTH_EXPANDED;

  return (
    <div className="flex h-screen" style={{ background: '#F1F5F9' }}>
      {/* Sidebar */}
      <div
        className="fixed left-0 top-0 h-full z-20 transition-all duration-300 ease-in-out"
        style={{ width: sidebarWidth }}
      >
        <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((prev) => !prev)} />
      </div>

      {/* Main area */}
      <div
        className="flex flex-col flex-1 transition-all duration-300 ease-in-out"
        style={{ marginLeft: sidebarWidth }}
      >
        {/* Header */}
        <div
          className="fixed top-0 z-10 transition-all duration-300 ease-in-out"
          style={{ left: sidebarWidth, right: 0 }}
        >
          <Header collapsed={collapsed} onToggle={() => setCollapsed((prev) => !prev)} />
        </div>

        {/* Content */}
        <main
          className="p-6 mt-16 overflow-auto"
          style={{ minHeight: 'calc(100vh - 64px)' }}
        >
          {children}
        </main>
      </div>
    </div>
  );
}

export default AppShell;
