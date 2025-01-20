import React from "react";

const cost_reasons = {
  Capabilities: {
    Customer: {
      WEB: {
        L2: {
          description:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit, ratione.",
          impact:
            "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eaque, voluptatem Lorem ipsum dolor, sit amet consectetur adipisicing elit. Suscipit ad, odio officiis quod dolores saepe! Odit totam fuga accusamus autem? Rerum odio minus atque, praesentium libero debitis a voluptatibus labore.",
        },
      },
    },
    Customer2: {
      WEB: {
        description:
          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit, ratione.",
        impact:
          "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eaque, voluptatem Lorem ipsum dolor, sit amet consectetur adipisicing elit. Suscipit ad, odio officiis quod dolores saepe! Odit totam fuga accusamus autem? Rerum odio minus atque, praesentium libero debitis a voluptatibus labore.",
      },
    },
  },
};

function NestedList() {
  const renderObject = (obj, a = 0) => {
    const list = [];
    a++;
    for (const [key, value] of Object.entries(obj)) {
      list.push(
        <li className="pt-1 pl-1" key={key}>
          <div className="pl-2.5">
            <strong>
              &#10070;{"\u00A0 "}
              {key}:
            </strong>
          </div>
          {value && typeof value === "object" ? (
            <ul className=" ml-3">{renderObject(value, a)}</ul>
          ) : (
            <p className="ml-7.5 pr-12 pb-1">{value}</p>
          )}
        </li>
      );
    }

    return list;
  };
  return (
    <ol className="list-none text-sm leading-6 text-dark bg-slate-200 bg-opacity-50 rounded-lg p-2">
      {renderObject(cost_reasons)}
    </ol>
  );
}

export default NestedList;
