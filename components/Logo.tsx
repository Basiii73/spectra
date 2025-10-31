import React from 'react';

const Logo: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M0 15C0 6.71573 6.71573 0 15 0H85C93.2843 0 100 6.71573 100 15V85C100 93.2843 93.2843 100 85 100H15C6.71573 100 0 93.2843 0 85V15ZM20 25C20 16.7157 26.7157 10 35 10H85C90.5228 10 95 14.4772 95 20V40C95 48.2843 88.2843 55 80 55H50C36.1929 55 25 43.8071 25 30C25 27.2386 22.7614 25 20 25ZM80 75C80 83.2843 73.2843 90 65 90H15C9.47715 90 5 85.5228 5 80V60C5 51.7157 11.7157 45 20 45H50C63.8071 45 75 56.1929 75 70C75 72.7614 77.2386 75 80 75Z"
      />
    </svg>
  );
};

export default Logo;
