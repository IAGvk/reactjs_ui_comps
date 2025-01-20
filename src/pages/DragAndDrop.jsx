import { useEffect, useState } from "react";
import {
  SquareChevronRight,
  Binary,
  BrainCog,
  Cloud,
  Container,
  LayoutTemplate,
  Server,
  ShieldCheck,
  Move,
} from "lucide-react";

import Select from "react-select";
import { dragAndDrop } from "@/constants/data";

const customStyles = {
  control: (provided, state) => ({
    ...provided,
    fontSize: "14px",
    minHeight: "20px",
    backgroundColor: "transparent",
    borderWidth: "1px",
    cursor: "pointer",
    "border-color": "#fff",
    "box-shadow": state.isFocused ? "0 0 0 1px #fff" : "",
    ":hover": {
      "border-color": "#fff",
    },
  }),
  singleValue: (provided) => ({
    ...provided,
    fontSize: "14px",
    color: "#fff",
  }),
  option: (provided) => ({
    ...provided,
    fontSize: "14px",
    padding: "5px 10px",
    cursor: "pointer",
  }),
  placeholder: (provided) => ({
    ...provided,
    color: "#ffffffcc",
  }),
  indicatorSeparator: (provided) => ({
    ...provided,
    marginTop: "5px",
    marginBottom: "5px",
    "background-color": "white",
  }),
};
const customStyles1 = {
  control: (provided, state) => ({
    ...provided,
    fontSize: "14px",
    minHeight: "20px",
    backgroundColor: "transparent",
    borderWidth: "2px",
    "border-color": "#000",
    "box-shadow": state.isFocused ? "unset" : "",
    ":hover": {
      "border-color": "#000",
    },
  }),
  singleValue: (provided) => ({
    ...provided,
    fontSize: "14px",
    color: "#000",
  }),
  option: (provided) => ({
    ...provided,
    fontSize: "14px",
    padding: "5px 10px",
  }),
  indicatorSeparator: (provided) => ({
    ...provided,
    marginTop: "5px",
    marginBottom: "5px",
    "background-color": "black",
  }),
};
const icons = [
  {
    name: "Frontend",
    icon: <LayoutTemplate className="w-12 h-12" />,
  },
  {
    name: "Backend",
    icon: <Server className="w-12 h-12" />,
  },
  {
    name: "Cloud",
    icon: <Cloud className="w-12 h-12" />,
  },
  {
    name: "AI Component",
    icon: <BrainCog className="w-12 h-12" />,
  },
  {
    name: "DDoS_protection",
    icon: <ShieldCheck className="w-12 h-12" />,
  },
  {
    name: "Encryption",
    icon: <Binary className="w-12 h-12" />,
  },
  {
    name: "Containerization",
    icon: <Container className="w-12 h-12" />,
  },
];

function DragAndDrop() {
  const [selectedOption, setSelectedOption] = useState({});
  const [gridA, setGridA] = useState({});
  const [gridB, setGridB] = useState([]);

  useEffect(() => {
    const fetchOptions = async () => {
      const finalOptions = dragAndDrop?.map((option) => {
        const matchedIcon = icons.find((item) => item.name === option.name);
        return {
          ...option,
          icon: matchedIcon.icon,
        };
      });
      setGridB(finalOptions);
    };
    fetchOptions();
  }, []);

  const handleDragStart = (event, item) => {
    
    event.dataTransfer.setData("item", item);
  };

  // Allow the drop by preventing the default action
  const handleDragOver = (event) => {
    event.preventDefault();
  };

  // Handle the drop event
  const handleDrop = (event, targetDiv) => {
    const item = event.dataTransfer.getData("item");
    if (targetDiv === "first") {
      setGridA((prev) => ({
        ...prev,
        [item]: {
          name: item,
          icon: gridB?.find((elem) => elem.name == item)?.icon,
          selection: selectedOption[item],
        },
      }));
    }
  };

  return (
    <>
      <div
        style={{ width: "calc(100% - 350px)", height: "calc(100dvh - 120px)" }}
        className="flex items-center "
      >
        <div
          className="p-3 bg-slate-200 w-full min-h-40"
          draggable={false}
          onDrop={(event) => handleDrop(event, "first")}
          onDragOver={handleDragOver}
        >
          {Object.values(gridA).length > 0 ? (
            <div className={`grid grid-cols-5 w-full gap-2 place-items-center`}>
              {Object.values(gridA).map((elem, i) => (
                <div
                  key={i}
                  className={`flex flex-col justify-center text-center items-center aspect-square w-full gap-1 border border-gray-400 rounded-lg bg-slate-100 p-4`}
                >
                  <div className="h-12 w-12">{elem.icon}</div>
                  <span className="">{elem.name}</span>
                  <span className="text-sm font-semibold">
                    {elem.selection.label}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col justify-center items-center w-full min-h-40 text-gray-500 gap-2">
              <Move className="h-10 w-10" />
              <span className=" text-2xl font-semibold">Drag Here</span>
            </div>
          )}
        </div>
      </div>

      <div className="h-dvh w-[350px] fixed right-0 top-0 bottom-0 bg-light grid grid-cols-2 place-items-center place-content-start gap-y-3 gap-x-2 p-3 overflow-auto">
        {gridB?.map((elem, i) => (
          <div
            key={i}
            className={`flex flex-col justify-center items-center w-full gap-1 ${
              selectedOption[elem.name] ? "cursor-grab" : "cursor-default"
            } `}
            draggable={!!selectedOption[elem.name]}
            onDragStart={(event) => handleDragStart(event, elem.name)}
          >
            <div
              className={`flex flex-col items-center ${
                selectedOption[elem.name]
                  ? "text-black"
                  : "text-[#ffffff] opacity-70"
              }`}
            >
              <div className="h-10 w-10">{elem.icon}</div>
              <span className=" font-medium">{elem.name}</span>
            </div>
            <Select
              className={`react-select-container w-full ${
                selectedOption[elem.name] ? "select-val " : ""
              }`}
              classNamePrefix="react-select"
              styles={selectedOption[elem.name] ? customStyles1 : customStyles}
              options={elem.options}
              value={selectedOption[elem.name]}
              onChange={(val) =>
                setSelectedOption((prev) => ({ ...prev, [elem.name]: val }))
              }
            />
          </div>
        ))}
      </div>
    </>
  );
}

export default DragAndDrop;
