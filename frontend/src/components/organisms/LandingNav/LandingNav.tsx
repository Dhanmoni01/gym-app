import React from 'react';
import { Button } from '@Components/atoms/Button';
import {
  BrandIcon,
  BrandName,
  NavBrand,
  NavCTA,
  NavContainer,
  NavLink,
  NavLinks,
} from './LandingNav.styled';
import type { LandingNavProps } from './LandingNav.types';

const LandingNav: React.FC<LandingNavProps> = ({ onLogin, onRegister }) => {
  return (
    <NavContainer>
      <NavBrand>
        <BrandIcon aria-hidden="true">🔥</BrandIcon>
        <BrandName>GymFlow</BrandName>
      </NavBrand>

      <NavLinks>
        <NavLink href="#features">Features</NavLink>
        <NavLink href="#pricing">Pricing</NavLink>
        <NavLink href="#about">About</NavLink>
      </NavLinks>

      <NavCTA>
        <Button variant="ghost" size="sm" onClick={onLogin}>
          Sign In
        </Button>
        <Button variant="primary" size="sm" onClick={onRegister}>
          Start Free Trial
        </Button>
      </NavCTA>
    </NavContainer>
  );
};

export default LandingNav;
