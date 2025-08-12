import React from "react";

const Container = ({className, children}) => {
  return (
    <div className={`max-w-[1400px] px-0.5 mx-auto ${className}`}>
      {children}
    </div>
  );
};

export default Container;
