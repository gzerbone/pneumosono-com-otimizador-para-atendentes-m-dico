import React from 'react';

interface OptionButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  type?: 'button' | 'submit';
}

const OptionButton: React.FC<OptionButtonProps> = ({ label, onClick, variant = 'primary', disabled = false, type = 'button' }) => {
  const baseClasses = "w-full text-center px-4 py-2.5 rounded-full transition-all duration-200 ease-in-out shadow-sm border focus:outline-none focus:ring-2 focus:ring-offset-2 font-medium text-sm";
  
  const variantClasses = {
    primary: 'bg-primary text-white hover:bg-opacity-90 border-transparent focus:ring-primary',
    secondary: 'bg-surface text-secondary hover:bg-gray-100 border-gray-200 focus:ring-secondary',
  };

  const disabledClasses = "opacity-50 cursor-not-allowed";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses[variant]} ${disabled ? disabledClasses : ''}`}
    >
      {label}
    </button>
  );
};

export default OptionButton;