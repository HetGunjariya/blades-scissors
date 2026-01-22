import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'outline' | 'text';
  onClick?: () => void;
  className?: string;
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  onClick, 
  className = '',
  fullWidth = false 
}) => {
  // Base styles: Tracking widely spaced, uppercase, refined font
  const baseStyles = "relative overflow-hidden inline-flex items-center justify-center px-10 py-4 text-xs font-bold tracking-[0.2em] uppercase transition-all duration-500 ease-out font-sans group";
  
  const variants = {
    primary: "bg-brand-gold text-brand-dark hover:bg-white hover:text-brand-tealDark",
    outline: "border border-brand-gold/50 text-brand-gold hover:border-brand-gold hover:bg-brand-gold hover:text-brand-dark",
    text: "text-brand-gold hover:text-white px-0"
  };

  const widthStyle = fullWidth ? "w-full" : "";

  return (
    <button 
      onClick={onClick} 
      className={`${baseStyles} ${variants[variant]} ${widthStyle} ${className}`}
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>
      {/* Subtle shine effect for primary buttons */}
      {variant === 'primary' && (
        <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />
      )}
    </button>
  );
};

export default Button;