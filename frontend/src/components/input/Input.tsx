import './Input.css';
import type React from 'react';
type Props = {
  label: string;
  type: string;
  name: string;
  placeholder?: string;
  value: string;
  isError?: string;
  disabled?: boolean;
  autoComplete?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
};

function Input({
  label,
  type,
  name,
  placeholder,
  value,
  isError,
  disabled = false,
  autoComplete,
  onChange,
  onBlur,
}: Props) {
  return (
    <div className="input-container">
      <p className='input-label'>{label}</p>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        className={`input ${isError ? 'error' : ''}`}
        value={value}
        disabled={disabled}
        autoComplete={autoComplete}
        onChange={onChange}
        onBlur={onBlur}
      />
    </div>
  )
}

export default Input