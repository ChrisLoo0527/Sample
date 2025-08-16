import React from 'react';

const chrisAvatarUrl = 'https://lh3.googleusercontent.com/d/19BvgUz4yT7e0ZcxQC3rBA73xwUsVovf-';

export const ChrisIcon: React.FC<{ className?: string }> = ({ className }) => (
    <img src={chrisAvatarUrl} alt="Chris Avatar" className={className} />
);

export const UserIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
    </svg>
);

export const SendIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
        <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
    </svg>
);