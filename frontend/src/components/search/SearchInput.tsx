import './SearchInput.css';
import type { ChangeEvent } from 'react';

type SearchInputProps = {
  value: string;
  onSearchChange: (value: string) => void;
};

function SearchInput({ value, onSearchChange }: SearchInputProps) {
  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    onSearchChange(e.target.value);
  }

  return (
    <div style={{ position: 'relative', display: 'flex', width: '100%' }}>
      <svg
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 17 17"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          position: 'absolute',
          left: '26px',
          top: '35%',
        }}
      >
        <path
          d="M15.8 15.8L12.175 12.175M14.1333 7.46665C14.1333 11.1486 11.1486 14.1333 7.46665 14.1333C3.78476 14.1333 0.799988 11.1486 0.799988 7.46665C0.799988 3.78476 3.78476 0.799988 7.46665 0.799988C11.1486 0.799988 14.1333 3.78476 14.1333 7.46665Z"
          stroke="#4C5C59"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <input
        className="search"
        type="search"
        placeholder="Search by title..."
        value={value}
        onChange={handleChange}
        aria-label="Search bookmarks by title"
      />
    </div>
  );
}

export default SearchInput;
