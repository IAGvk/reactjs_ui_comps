import React from "react";

function Card({
  title,
  wrapperClass,
  bodyClass = "p-2",
  headerClass = "text-primary text-xl font-bold",
  children,
}) {
  return (
    <div
      className={`shadow-lg rounded-lg overflow-hidden bg-white ${wrapperClass}`}
    >
      {title && <div className={`px-5 py-4  ${headerClass}`}>{title}</div>}
      <div className={bodyClass}>{children}</div>
    </div>
  );
}

export default Card;
