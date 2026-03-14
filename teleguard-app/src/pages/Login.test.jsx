import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Login from './Login';

// Mock useNavigate from react-router-dom
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe('Login Component', () => {
  const renderLogin = () => {
    return render(
      <BrowserRouter>
        <Login />
      </BrowserRouter>
    );
  };

  it('renders branding and title correctly', () => {
    renderLogin();

    // Check for main title elements
    expect(screen.getByText('TeleGuard')).toBeInTheDocument();
    expect(screen.getByText('Infinite')).toBeInTheDocument();

    // Check for branding text
    expect(screen.getByText('Secure • Anonymous • Infinite')).toBeInTheDocument();
    expect(screen.getByText('Welcome to the Network')).toBeInTheDocument();
    expect(screen.getByText('No email, no phone, just encryption.')).toBeInTheDocument();
  });

  it('calls navigate with /vault when "Generate Secure ID" is clicked', () => {
    renderLogin();

    const loginButton = screen.getByText('Generate Secure ID');
    expect(loginButton).toBeInTheDocument();

    // Simulate click
    fireEvent.click(loginButton);

    // Verify navigation was called with correct path
    expect(mockNavigate).toHaveBeenCalledWith('/vault');
  });

  it('renders secondary links and footer information', () => {
    renderLogin();

    expect(screen.getByText('Restore from Private Key')).toBeInTheDocument();
    expect(screen.getByText('End-to-End Encrypted')).toBeInTheDocument();
    expect(screen.getByText('Privacy Protocol')).toBeInTheDocument();
    expect(screen.getByText('Infrastructure')).toBeInTheDocument();
    expect(screen.getByText('Open Source')).toBeInTheDocument();
  });
});
