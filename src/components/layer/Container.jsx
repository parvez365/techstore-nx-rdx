import React from "react";

const Container = ({className, children}) => {
  return (
    <div className={`max-w-7xl mx-auto px-1 pt-27.5 lg:pt-28.75 ${className}`}>
      {children}
    </div>
  );
};

export default Container;
