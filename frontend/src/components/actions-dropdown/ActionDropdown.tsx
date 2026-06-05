
import { useState, useRef, useEffect, type ReactNode } from 'react';
import './ActionDropdown.css';
import DotsIcon from '../icon/Dots.jsx';
import { DropdownAction } from '@/types/DropdownAction';
import { BookmarkActionType } from '@/types/BookmarkActionType';

type ActionDropdownProps = {
  actions: DropdownAction[];
  onActionClicked: (action: BookmarkActionType) => void;
};

function ActionDropdown({ actions, onActionClicked }: ActionDropdownProps) {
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

  function handleClick(action: BookmarkActionType) {
    onActionClicked(action);
    setOpen(false);
  }

  return (
    <div className="action-dropdown" ref={ref}>
      <DotsIcon
        className={`dots-menu ${open ? 'opened' : ''}`}
        onClickHandler={() => setOpen(!open)}
      />

      {open && (
        <ul className="dropdown-menu">
          {actions.map((action) => (
            <li key={action.action} onClick={() => handleClick(action.action)}>
              {action.icon}
              {action.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ActionDropdown;
