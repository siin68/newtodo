import React from 'react';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange'> {
  label?: string;
  isChecked?: boolean;
  isDisabled?: boolean;
  isIndeterminate?: boolean;
  error?: string;
  className?: string;
  onChange?: (checked: boolean) => void;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  label,
  isChecked = false,
  isDisabled = false,
  isIndeterminate = false,
  error,
  className = '',
  onChange,
  ...props
}) => {
  const checkboxRef = React.useRef<HTMLInputElement>(null);
  
  React.useEffect(() => {
    if (checkboxRef.current) {
      checkboxRef.current.indeterminate = isIndeterminate;
    }
  }, [isIndeterminate]);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (onChange) {
      onChange(e.target.checked);
    }
  };
  
  const baseStyles = 'h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50';
  const errorStyles = error ? 'border-red-500' : '';
  
  return (
    <div className={`flex items-start ${className}`}>
      <div className="flex items-center h-5">
        <input
          ref={checkboxRef}
          type="checkbox"
          className={`${baseStyles} ${errorStyles}`}
          checked={isChecked}
          disabled={isDisabled}
          onChange={handleChange}
          {...props}
        />
      </div>
      
      {label && (
        <div className="ml-3">
          <label className={`text-sm font-medium ${isDisabled ? 'text-gray-400' : 'text-gray-700'} cursor-pointer`}>
            {label}
          </label>
          {error && (
            <p className="mt-1 text-sm text-red-600">{error}</p>
          )}
        </div>
      )}
    </div>
  );
};
