import React from "react";
import { badgesListData } from "@/constants/data";
import { AlertTriangle, Calendar, Eye, Shield, Sliders } from "lucide-react";
import { Icon } from "@iconify/react";

function BadgesList() {
  return (
    <div className="grid grid-cols-2 gap-4 mb-4">
      {badgesListData.map((elem, i) => (
        <div key={i}>
          <h4 className="text-sm font-semibold text-dark mb-2">{elem.label}</h4>
          <div className="flex flex-wrap gap-2">
            {elem.values.map((val, i) => (
              <span
                key={i}
                className={`flex items-center gap-1 text-xs bg-primary px-2 py-1 rounded-full ${val.class}`}
              >
                {val.icon && <Icon icon={val.icon} className="text-base" />}
                {val.text}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default BadgesList;
