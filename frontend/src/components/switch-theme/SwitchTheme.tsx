import './SwitchTheme.css';

import { useState } from 'react';
import SunIcon from '../icon/SunIcon';
import MoonIcon from '../icon/MoonIcon';
import { useTheme } from '@/context/ThemeProvider';


function SwitchTheme() {
    const {theme, toggleTheme} = useTheme();
    const [on, setOn] = useState(theme ==='light'? false : true);

    function handleThemeChange() {
        setOn(!on);
        toggleTheme();
    }

    return (
        <div
            className={`switch ${on ? "on" : ""}`}
            onClick={handleThemeChange}
        >
            <SunIcon />
            <MoonIcon />
            <div className="thumb" />
        </div>
    );
}

export default SwitchTheme;
