import React from 'react';
import { motion } from 'motion/react';

interface NeumorphicButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
  className?: string;
}

export const NeumorphicButton: React.FC<NeumorphicButtonProps> = ({ 
  variant = 'primary', 
  children, 
  className = '', 
  ...props 
}) => {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`neu-button px-8 py-3 rounded-2xl font-semibold transition-all duration-200 ${
        variant === 'primary' ? 'text-ink-blue' : 'text-gray-600'
      } ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};

interface NeumorphicCardProps {
  children: React.ReactNode;
  className?: string;
  pressed?: boolean;
}

export const NeumorphicCard: React.FC<NeumorphicCardProps> = ({ 
  children, 
  className = '', 
  pressed = false 
}) => {
  return (
    <div className={`${pressed ? 'neu-pressed' : 'neu-flat'} rounded-3xl p-6 ${className}`}>
      {children}
    </div>
  );
};
