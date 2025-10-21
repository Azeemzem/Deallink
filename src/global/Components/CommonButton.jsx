import React from 'react';

const CommonButton = ({
    label,
    icon: Icon,
    iconPosition = 'left',
    onClick,
    type = 'button',
    className = '',
    disabled = false,
}) => {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`
        inline-flex items-center px-5 h-[52px] rounded-full font-bold
        text-white cursor-pointer disabled:bg-gray-400 disabled:cursor-not-allowed
        transition-colors duration-300 ${className}`}
        >
            {iconPosition === 'left' && Icon && (
                <Icon className="w-5 h-5 mr-2" aria-hidden="true" />
            )}

            <span>{label}</span>

            {iconPosition === 'right' && Icon && (
                <Icon className="w-5 h-5 ml-2" aria-hidden="true" />
            )}
        </button>
    );
};

export default CommonButton;
