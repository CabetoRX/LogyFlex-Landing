import React from 'react';

// Keep prerendered content visible, including when JavaScript is unavailable.
const Reveal = ({ children, delay, y, once, className = '', as: Tag = 'div', ...rest }) => (
  <Tag className={className} {...rest}>{children}</Tag>
);

export default Reveal;
export { Reveal };
