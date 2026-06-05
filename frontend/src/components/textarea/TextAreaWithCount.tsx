import './TextAreaWithCount.css';
import type { ChangeEvent } from 'react';

type TextAreaWithCountProps = {
  label?: string;
  name: string;
  value?: string;
  maxLength: number;
  onChange: (e: ChangeEvent<HTMLTextAreaElement>) => void;
  rows?: number;
  placeholder?: string;
  isError?: string;
};

function TextAreaWithCount({
  label,
  name,
  value,
  maxLength,
  onChange,
  rows = 5,
  placeholder,
  isError,
}: TextAreaWithCountProps) {
  const text = value ?? '';
  const length = text.length;

  return (
    <div className="textarea-container">
      {label ? <label className="textarea-label">{label}</label> : null}
      <textarea
        className={`textarea ${isError ? 'error' : ''}`}
        name={name}
        value={text}
        maxLength={maxLength}
        onChange={onChange}
        rows={rows}
        placeholder={placeholder}
      />
      <div className="textarea-count" aria-live="polite">
        {length}/{maxLength}
      </div>
    </div>
  );
}

export default TextAreaWithCount;
