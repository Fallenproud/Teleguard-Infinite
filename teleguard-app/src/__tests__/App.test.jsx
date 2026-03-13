import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from '../App';
import { Outlet } from 'react-router-dom';
import { describe, it, expect, vi, afterEach } from 'vitest';

// Mocks to isolate routing behavior
vi.mock('../pages/Login', () => ({
  default: () => <div data-testid="login-page">Login Page</div>
}));

vi.mock('../pages/Vault', () => ({
  default: () => <div data-testid="vault-page">Vault Page</div>
}));

vi.mock('../pages/ComingSoon', () => ({
  default: () => <div data-testid="coming-soon-page">Coming Soon Page</div>
}));

vi.mock('../components/Layout', () => ({
  default: () => (
    <div data-testid="layout">
      Layout
      <Outlet />
    </div>
  )
}));

describe('App Routing', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should render the Login page at the root route ("/")', () => {
    window.history.pushState({}, '', '/');
    render(<App />);
    expect(screen.getByTestId('login-page')).toBeInTheDocument();
  });

  it('should render the Vault page wrapped in Layout at "/vault"', () => {
    window.history.pushState({}, '', '/vault');
    render(<App />);
    expect(screen.getByTestId('layout')).toBeInTheDocument();
    expect(screen.getByTestId('vault-page')).toBeInTheDocument();
  });

  it('should render the Coming Soon page wrapped in Layout for unmatched routes', () => {
    window.history.pushState({}, '', '/some-random-page');
    render(<App />);
    expect(screen.getByTestId('layout')).toBeInTheDocument();
    expect(screen.getByTestId('coming-soon-page')).toBeInTheDocument();
  });
});
