import './Dots.css';

type DotsIconProps = {
  className?: string;
  onClickHandler: () => void;
  ariaLabel?: string;
};

function DotsIcon({
  className,
  onClickHandler,
  ariaLabel = 'More actions',
}: DotsIconProps) {
  return (
        <svg
            aria-label={ariaLabel}
            role="img"
            onClick={onClickHandler}
            className={className}
            xmlns="http://www.w3.org/2000/svg"
            width="800px" height="800px" viewBox="0 0 52 52" enableBackground="new 0 0 52 52" xmlSpace="preserve">
            <path d="M20,44c0-3.3,2.7-6,6-6s6,2.7,6,6s-2.7,6-6,6S20,47.3,20,44z M20,26c0-3.3,2.7-6,6-6s6,2.7,6,6s-2.7,6-6,6
	S20,29.3,20,26z M20,8c0-3.3,2.7-6,6-6s6,2.7,6,6s-2.7,6-6,6S20,11.3,20,8z"/>
        </svg>
  );
}

export default DotsIcon;