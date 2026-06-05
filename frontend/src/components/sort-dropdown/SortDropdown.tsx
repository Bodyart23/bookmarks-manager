import { SortAction, SortActionOption } from '@/types/SortActionTypes';
import CheckIcon from '../icon/CheckIcon';
import SortIcon from '../icon/SortIcon';
import './SortDropdown.css';
import { useState, useRef, useEffect } from 'react';

type SortDropdownProps = {
  sortActions: SortActionOption[];
  sortHandler: (action: SortAction) => void;
  selectedAction: SortAction;
};

function SortDropdown({ sortActions, sortHandler, selectedAction }: SortDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && e.target instanceof Node && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function handleOptionClick(action: SortAction) {
    setOpen(false);
    sortHandler(action);
  }

  return (
    <div className="sort-dropdown" ref={ref}>
      <button type="button" className="sort-button" onClick={() => setOpen(!open)}>
        <SortIcon />
        Sort by
      </button>

      {open && (
        <ul className="sort-menu" role="listbox">
          {sortActions.map((action) => (
            <li
              key={action.action}
              role="option"
              aria-selected={selectedAction === action.action}
              className="sort-menu-item"
              onClick={() => handleOptionClick(action.action)}
            >
              {action.action}
              {selectedAction === action.action && <CheckIcon />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SortDropdown;
