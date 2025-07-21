import React from "react";

const Container = ({className, children}) => {
  return (
    <div className={`max-w-[1024px] mx-auto ${className}`}>
      {children}
    </div>
  );
};

export default Container;
