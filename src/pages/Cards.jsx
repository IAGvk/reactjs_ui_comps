import React, { useState } from "react";
import Card from "@/components/Card";
import {
  AlertTriangle,
  Calendar,
  Layers,
  Eye,
  Shield,
  Sliders,
} from "lucide-react";

import SelectionCard from "@/components/SelectionCard";
import BadgesList from "@/components/BadgesList";
import NestedList from "@/components/NestedList";
const data = [
  {
    icon: <Layers />,
    heading: "Heading1",
    subheading: "Lorem ipsum dolor sit.",
  },
  {
    icon: <AlertTriangle />,
    heading: "Heading2",
    subheading: "Lorem ipsum dolor sit.",
  },
  {
    icon: <Layers />,
    heading: "Heading3",
    subheading: "Lorem ipsum dolor sit.",
  },
];
function Cards() {
  const [active, setActive] = useState(false);
  return (
    <div className="grid grid-cols-3 gap-y-5">
      <Card
        title="Lorem, ipsum."
        headerClass="bg-primary font-bold text-lg text-secondary"
      >
        <div className="flex flex-col items-start gap-5">
          {data.map((elem, i) => (
            <div className="flex items-center gap-5" key={i}>
              <div className="text-accent-light">{elem.icon}</div>
              <div>
                <h4 className="font-semibold text-dark">{elem.heading}</h4>
                <p className="text-primary text-opacity-70">
                  {elem.subheading}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <SelectionCard
        wrapperClass="col-span-3"
        title="Lorem, ipsum dolor."
        selection
        bodyClass="p-6 bg-white"
        active={active}
        onClick={()=>setActive(!active)}
      >
        <BadgesList />
        <div>
          <h4 className="text-sm font-semibold text-dark mb-2">
            Opportunities:
          </h4>
          <ul className="list-disc list-inside text-primary text-opacity-90 space-y-1 text-sm">
            <li>Lorem ipsum dolor sit.</li>
            <li>Lorem ipsum dolor sit.</li>
          </ul>
        </div>
      </SelectionCard>
      <Card wrapperClass="col-span-3 border border-black" bodyClass="px-5 pt-1 pb-5" title="Nested List" headerClass="text-xl font-semibold text-primary">
        <NestedList />
      </Card>
    </div>
  );
}

export default Cards;
