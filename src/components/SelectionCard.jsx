import {
  AlertTriangle,
  Calendar,
  CheckCircle,
  Eye,
  Shield,
  Sliders,
} from "lucide-react";
import React from "react";

function SelectionCard({
  wrapperClass,
  active = false,
  title,
  selection,
  bodyClass = "p-6",
  onClick,
  children,
}) {
  return (
    <div
      className={`rounded-xl shadow-lg overflow-hidden relative 
        ${selection && "cursor-pointer"} ${selection && active ? "ring-2 ring-primary" : "" } 
        ${wrapperClass} `
      }
      onClick={onClick}
    >
      {selection && (
        <div className="absolute top-6 right-6 z-10">
          <CheckCircle
            className={`w-6 h-6 ${
              active ? "text-green-300 " : "text-light-gray"
            }`}
          />
        </div>
      )}

      {title && (
        <div className="p-4 bg-primary">
          <div className="flex items-center text-2xl font-bold text-grayish gap-4">
            <div className="px-3 aspect-square bg-grayish bg-opacity-20 rounded-full flex items-center justify-center ">
              <span className="uppercase">{title.charAt(0)}</span>
            </div>
            {title}
          </div>
        </div>
      )}
      <div className={bodyClass}>{children}</div>
    </div>
  );
}

export default SelectionCard;
