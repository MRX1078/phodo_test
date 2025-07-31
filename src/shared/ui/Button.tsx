import cn from 'classnames';
import React from 'react';

type ButtonColor = 'primary' | 'secondary' | 'gray' | 'error' | 'logout' | 'transparent';

const colorMap: Record<ButtonColor, { bg: string; text: string }> = {
  primary: { bg: 'bg-white', text: 'text-black' },
  secondary: { bg: 'bg-secondary-500', text: 'text-black' },
  gray: { bg: 'bg-secondary-600', text: 'text-black' },
  error: { bg: 'bg-error-300', text: 'text-error-600' },
  logout: { bg: 'bg-none', text: 'text-error-500' },
  transparent: { bg: 'bg-transparent', text: 'text-black' },
};

export interface ButtonProps {
  color?: ButtonColor;
  startContentIcon?: React.ReactNode;
  variant?: 'solid' | 'bordered';
  size?: 'sm' | 'md' | 'lg';
  radius?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
  onClick?: () => void;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'solid',
  size = 'lg',
  radius = 'md',
  color = 'primary',
  startContentIcon,
  className = '',
  disabled = false,
  children,
  ...props
}) => {
  const selected = colorMap[color];

  return (
    <button
      {...props}
      className={cn(
        disabled ? 'pointer-events-none opacity-50' : '',
        selected.bg,
        selected.text,
        `flex h-[72px] items-center justify-center gap-2 self-stretch rounded-2xl p-4`,

        className,
      )}
    >
      {startContentIcon && <span className="mr-2">{startContentIcon}</span>}
      {children}
    </button>
  );
};
