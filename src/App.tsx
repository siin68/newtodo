import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AuthPage from './pages/AuthPage';
import TodoPage from './pages/TodoPage';

/**
 * APP COMPONENT
 * Setup routing cho toàn bộ app:
 * - / : AuthPage (Login/Register)
 * - /todos : TodoPage (Main app)
 */

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Route */}
        <Route path="/" element={<AuthPage />} />

        {/* Todo Route */}
        <Route path="/todos" element={<TodoPage />} />

        {/* Catch all - redirect to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
