import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@Components/atoms/Button';
import { Input } from '@Components/atoms/Input';
import { ROUTES } from '@Constants/routes';
import { useAppDispatch } from '@Store/store';
import { setUser, setTokens } from '@Store/auth/slice';
import { useAuth } from '@Hooks/useAuth';
import { validateLoginForm } from '@Utils/validators';
import {
  AuthCard,
  AuthFooter,
  AuthForm,
  AuthLogo,
  AuthSubtitle,
  AuthTitle,
  AuthWrapper,
  Divider,
} from './Auth.styled';

const DEMO_USER = {
  id: 'demo-001',
  email: 'admin@gymflow.com',
  firstName: 'Alex',
  lastName: 'Carter',
  role: 'admin' as const,
  gymId: 'gym-001',
  isEmailVerified: true,
  createdAt: new Date().toISOString(),
};

const DEMO_TOKENS = {
  accessToken: 'demo-access-token',
  refreshToken: 'demo-refresh-token',
  expiresIn: 3600,
};

const Login: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { login, isLoading, error } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateLoginForm(email, password);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    const result = await login({ email, password });
    if (!result.type.endsWith('/rejected')) {
      navigate(ROUTES.DASHBOARD);
    }
  };

  const handleDemoLogin = () => {
    dispatch(setUser(DEMO_USER));
    dispatch(setTokens(DEMO_TOKENS));
    navigate(ROUTES.DASHBOARD);
  };

  return (
    <AuthWrapper>
      <AuthCard>
        <AuthLogo>
          <span style={{ fontSize: '2rem' }}>🔥</span>
        </AuthLogo>
        <AuthTitle>Welcome back</AuthTitle>
        <AuthSubtitle>Sign in to your GymFlow account</AuthSubtitle>

        <Button
          variant="secondary"
          isFullWidth
          onClick={handleDemoLogin}
          style={{ marginBottom: '0.5rem' }}
        >
          ⚡ Demo Login — no backend needed
        </Button>

        <Divider><span>or sign in with email</span></Divider>

        <AuthForm onSubmit={handleSubmit} noValidate>
          <Input
            type="email"
            label="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            error={errors.email}
            autoComplete="email"
            required
          />
          <Input
            type="password"
            label="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            error={errors.password || (error ?? undefined)}
            autoComplete="current-password"
            required
          />
          <Button
            variant="primary"
            type="submit"
            isLoading={isLoading}
            isFullWidth
          >
            Sign In
          </Button>
        </AuthForm>

        <AuthFooter>
          Don't have an account?{' '}
          <span onClick={() => navigate(ROUTES.REGISTER)}>Create one</span>
        </AuthFooter>
      </AuthCard>
    </AuthWrapper>
  );
};

export default Login;
