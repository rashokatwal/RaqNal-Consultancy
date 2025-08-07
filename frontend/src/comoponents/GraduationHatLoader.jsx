import React from "react";

const GraduationHatLoader = () => {
  return (
    <div className="flex justify-center items-center h-64 animate-pulse">
      <div className="relative w-20 h-16 animate-bounce">
        {/* Cap */}
        <div className="w-10 h-10 bg-(--secondary-color) skew-y-10 skew-x-30 rotate-[-35deg] rounded absolute top-0 left-0"></div>

        {/* Base */}
        <div className="w-10 h-8 bg-(--secondary-color) rounded absolute top-4"></div>

        {/* Tassel */}
        <div className="absolute top-5 left-[65%] w-1 h-6 bg-yellow-400 animate-swing z-[-10]"></div>
      </div>
    </div>
  );
};

export default GraduationHatLoader;