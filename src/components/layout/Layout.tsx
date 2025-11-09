import type { ReactNode } from 'react';
import Header from './Header';

/**
 * LAYOUT COMPONENT
 * Wrapper cho toàn bộ app
 * Bao gồm:
 * - Header (nếu user đã login)
 * - Main content (children)
 */

interface LayoutProps {
  children: ReactNode;
  showHeader?: boolean; // Option để ẩn/hiện header
}

const Layout = ({ children, showHeader = true }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      {showHeader && <Header />}

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>

      {/* Footer (optional) */}
      <footer className="bg-white border-t border-gray-200 py-4 mt-auto">
        <div className="container mx-auto px-4 text-center text-gray-600 text-sm">
          <p>© 2024 Todo App. Made with ❤️ by Redux Toolkit</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
