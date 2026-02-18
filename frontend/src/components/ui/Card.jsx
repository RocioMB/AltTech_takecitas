import React from 'react';

const Card = ({ title, children, headerColor = "primary", footer }) => (
  <div className="card shadow mb-4">
    <div className={`card-header bg-${headerColor} text-white d-flex justify-content-between align-items-center`}>
      {title}
    </div>
    <div className="card-body">{children}</div>
    {footer && <div className="card-footer">{footer}</div>}
  </div>
);
export default Card;