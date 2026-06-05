import './UserInfoDropdown.css';
import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SwitchTheme from '../switch-theme/SwitchTheme';
import ThemeIcon from '../icon/ThemeIcon';
import LogoutIcon from '../icon/LogoutIcon';
import { useAuth } from '@/hooks/useAuth';

function UserInfoDropdown() {
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (ref.current && e.target instanceof Node && !ref.current.contains(e.target)) {
                setOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className="user-info-dropdown" ref={ref}>
            <div
                className={`user-icon ${open ? 'open': ''}`}
                onClick={() => setOpen(true)}
            >
            </div>

            {open && user && (
                <div className="user-info-menu">
                    <div className='user-info user-info-item'>
                        <div className='user-icon'></div>
                        <div className='user-data'>
                            <p className='name'>{user.fullName}</p>
                            <p className='email'>{user.email}</p>
                        </div>
                    </div>
                    <div className='theme-toggle user-info-item'>
                        <div className='theme-label'>
                            <ThemeIcon />
                            <p>Theme</p>
                        </div>
                        <SwitchTheme />
                    </div>
                    <button
                        type="button"
                        className="logout user-info-item"
                        onClick={() => {
                            setOpen(false);
                            logout();
                            navigate('/log-in', { replace: true });
                        }}
                    >
                        <LogoutIcon />
                        <p>Logout</p>
                    </button>
                </div>
            )}
        </div>
    )
}

export default UserInfoDropdown;
