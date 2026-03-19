import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import SignIn from './pages/SignIn';
import { AuthContext } from './contexts/AuthContext';

test('Deve renderizar os inputs de Email e Senha com o Botão de Login (Testing DOM Render)', () => {
  // Simulamos os valores de Context da Sessão local
  const mockContext = { signIn: jest.fn(), isAuthenticated: false };
  
  render(
    <AuthContext.Provider value={mockContext}>
      <BrowserRouter>
        <SignIn />
      </BrowserRouter>
    </AuthContext.Provider>
  );

  const emailLabelElement = screen.getByText(/E-mail/i);
  const passwordLabelElement = screen.getByText(/Senha/i);
  const submitButtonElement = screen.getByRole('button', { name: /Entrar no sistema/i });

  expect(emailLabelElement).toBeInTheDocument();
  expect(passwordLabelElement).toBeInTheDocument();
  expect(submitButtonElement).toBeInTheDocument();
});
