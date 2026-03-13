import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';

// Lazy loading the page components for code splitting
const Login = React.lazy(() => import('./pages/Login'));
const Vault = React.lazy(() => import('./pages/Vault'));
const ComingSoon = React.lazy(() => import('./pages/ComingSoon'));

// Fallback component while lazy-loading
const LoadingFallback = () => (
  <div className="flex h-screen w-full items-center justify-center bg-background-dark text-primary">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          <Route path="/" element={<Login />} />

          {/* Authenticated Routes */}
          <Route element={<Layout />}>
            <Route path="/vault" element={<Vault />} />
            {/* Catch all other routes to show placeholder */}
            <Route path="*" element={<ComingSoon />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
