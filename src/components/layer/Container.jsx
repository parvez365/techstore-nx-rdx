import React from "react";

const Container = ({className, children}) => {
  return (
    <div className={`max-w-[1280px] mx-auto px-1 md:px-2 ${className}`}>
      {children}
    </div>
  );
};

export default Container;
