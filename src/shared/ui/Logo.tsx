import React from 'react';

import logo from '/logo.svg';

import { Link } from 'react-router';

interface LogoProps {
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className }) => {
  return (
    <Link to="/" className={className ? `${className} self-center` : 'self-center'}>
      <img src={logo} alt="logo" className="w-32" />
    </Link>
  );
};
