import React, { useState } from "react";
import { Star } from "lucide-react";
import { selectionTabs } from "@/constants/data";

function SelectionTab({ active, star, text, onClick }) {
  return (
    <button
      className={`flex items-center px-4 py-2 rounded-full text-sm transition-all duration-200 
            ${
              active
                ? "text-white bg-gradient-to-r from-accent-light to-primary "
                : "bg-white text-dusky-teal ring-2 ring-gray-300 ring-inset"
            }
          `}
      onClick={onClick}
    >
      {star && (
        <Star size={14} className="mr-2 text-yellow-400" fill="yellow" />
      )}
      {text}
    </button>
  );
}

export default SelectionTab;
