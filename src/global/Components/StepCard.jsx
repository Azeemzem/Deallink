import React from "react";

const StepCard = ({ imageSrc, title, description, bgClass }) => {
    return (
        <div className="flex flex-col items-center text-center max-w-[350px]">
            <div className={`rounded-[15px] h-[70px] w-[70px] mb-4 flex items-center justify-center ${bgClass}`}>
                <img src={imageSrc} alt={title} className="w-10 h-10 object-contain mx-auto" />
            </div>
            <p className="font-bold text-[#000] text-[20px] mb-1">{title}</p>
            <p className="text-[#252525]">{description}</p>
        </div>
    );
};

export default StepCard;
