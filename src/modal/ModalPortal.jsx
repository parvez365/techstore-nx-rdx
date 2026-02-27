import React from 'react';
import { createPortal } from 'react-dom';

const ModalPortal = ({ children }) => {
  return createPortal(
    <div>{children}</div>,
    document.getElementById('portal-root')
  );
}

export default ModalPortal;