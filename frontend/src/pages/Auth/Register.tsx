import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@Components/atoms/Button';
import { Input } from '@Components/atoms/Input';
import { ROUTES } from '@Constants/routes';
import { AuthCard, AuthFooter, AuthForm, AuthSubtitle, AuthTitle, AuthWrapper } from './Auth.styled';

const Register: React.FC = () => {
  const navigate = useNavigate();

  return (
    <AuthWrapper>
      <AuthCard>
        <AuthTitle>Create your account</AuthTitle>
        <AuthSubtitle>Start managing your gym with GymFlow</AuthSubtitle>

        <AuthForm onSubmit={(e) => e.preventDefault()}>
          <Input label="Gym Name" placeholder="e.g. Iron Peak Fitness" isFullWidth />
          <Input label="Your Name" placeholder="Full name" isFullWidth />
          <Input type="email" label="Email" placeholder="you@example.com" isFullWidth />
          <Input type="password" label="Password" placeholder="Create a strong password" isFullWidth />
          <Button variant="primary" type="submit" isFullWidth>
            Create Account
          </Button>
        </AuthForm>

        <AuthFooter>
          Already have an account?{' '}
          <span onClick={() => navigate(ROUTES.LOGIN)}>Sign in</span>
        </AuthFooter>
      </AuthCard>
    </AuthWrapper>
  );
};

export default Register;
