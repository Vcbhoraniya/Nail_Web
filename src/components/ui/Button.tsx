import React from 'react';
import { Loader2 } from 'lucide-react';
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}
export function Button({
  children,
  className = '',
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles =
  'inline-flex items-center justify-center rounded-full font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  const variants = {
    primary:
    'bg-[#B76E79] text-white hover:bg-[#9E5A63] focus:ring-[#B76E79] shadow-lg hover:shadow-xl hover:-translate-y-0.5',
    secondary:
    'bg-[#2D2D2D] text-white hover:bg-black focus:ring-[#2D2D2D] shadow-md',
    outline:
    'border-2 border-[#B76E79] text-[#B76E79] hover:bg-[#B76E79] hover:text-white focus:ring-[#B76E79]',
    ghost: 'text-[#2D2D2D] hover:bg-[#F9E4E4] hover:text-[#B76E79]'
  };
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };
  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || isLoading}
      {...props}>

      {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
      {children}
    </button>);

}