import './CheckIcon.css';

function CheckIcon({ ariaLabel = 'Check mark' }){
    return(
        <svg aria-label={ariaLabel} role="img" width="13" height="9" className='check-icon' xmlns="http://www.w3.org/2000/svg"><path d="M11.284.022c-.24.041-.116-.077-3.755 3.557l-3.445 3.44L2.643 5.58C1.028 3.967 1.101 4.028.78 4.012a.67.67 0 0 0-.526.189.754.754 0 0 0-.165.886c.068.148 3.507 3.572 3.668 3.653a.766.766 0 0 0 .696-.022C4.5 8.69 6.224 6.987 8.282 4.935c3.442-3.432 3.748-3.743 3.802-3.862a.792.792 0 0 0 .026-.585.757.757 0 0 0-.826-.466" fillRule="evenodd"/></svg>
    )
}

export default CheckIcon;