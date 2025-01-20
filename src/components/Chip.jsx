import React from "react";

const Chip = ({
  text = "Dummy text",
  addCloseBtn = false,
  className,
  textClass,
}) => {
  return (
    <>
      <div className="chip-wrap">
        <div className={`px-6 py-2.5 rounded-full ${className}`}>
          <span className={`${textClass}`}>
            {text}{" "}
            {addCloseBtn && (
              <button className="ml-4 bg-transparent focus:outline-none">
                <i className="fa-solid fa-close"></i>
              </button>
            )}
          </span>
        </div>
      </div>
    </>
  );
};

export default Chip;
