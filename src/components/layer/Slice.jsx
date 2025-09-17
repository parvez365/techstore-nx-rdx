import { Fragment } from "react";

const Slice = ({ items, limit, children }) => {
  const slicedItems = items.slice(0, limit);
  
  return (
    <>
      {slicedItems.map((item, index) => (
        <Fragment key={item.id || index}>
          {children(item)}
        </Fragment>
      ))}
    </>
  );
};

export default Slice;