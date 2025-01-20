import { createRef, useEffect, useState, useRef } from "react";

const TabBar = ({ tabsData, activeTabName, onTabClick }) => {
  const tabGroupRef = useRef();
  const sliderRef = useRef();
  const [refs, setRefs] = useState([]);
  const [isAtLeftEnd, setIsAtLeftEnd] = useState(true);
  const [isAtRightEnd, setIsAtRightEnd] = useState(true);

  useEffect(() => {
    const refs = tabsData.map(() => createRef());
    setRefs(refs);
  }, [tabsData]);

  useEffect(() => {
    const i = tabsData.findIndex((tab) => tab.tabName === activeTabName);
    if (!sliderRef.current || !refs[i]?.current) return;
    const w = refs[i].current.offsetWidth;
    const left = refs[i].current.offsetLeft;
    sliderRef.current.style.left = `${left + 10}px`;
    sliderRef.current.style.width = `${w - 20}px`;
  }, [activeTabName, refs, tabsData]);

  // Scroll into view of active tab when active tab changes
  useEffect(() => {
    const i = tabsData.findIndex((tab) => tab.tabName === activeTabName);
    if (!refs[i]?.current) return;
    refs[i]?.current.scrollIntoView({ block: "nearest", inline: "center" });
    setIsAtLeftEnd(tabGroupRef.current?.scrollLeft === 0);
    setIsAtRightEnd(
      tabGroupRef.current?.scrollLeft + tabGroupRef.current?.clientWidth ===
        tabGroupRef.current?.scrollWidth
    );
  }, [refs, tabsData, activeTabName]);

  // Keep an eye on horizontal scrolling to detect whether we are at left end, at right end, or in between.
  const handleScroll = () => {
    setIsAtLeftEnd(tabGroupRef.current?.scrollLeft === 0);
    setIsAtRightEnd(
      tabGroupRef.current?.scrollLeft + tabGroupRef.current?.clientWidth ===
        tabGroupRef.current?.scrollWidth
    );
  };

  return (
    <div className="relative w-full overflow-hidden">
      <div
        ref={tabGroupRef}
        onScroll={handleScroll}
        className="relative flex w-full overflow-auto scroll-smooth rounded-sm font-medium text-gray-800 [&::-webkit-scrollbar]:hidden"
      >
        {tabsData.map((tab, i) => (
          <button
            ref={refs[i]}
            key={i}
            onClick={() => onTabClick(tab.tabName)}
            className={`relative shrink-0 cursor-pointer  px-3 py-1 transition-all hover:bg-gray-200 hover:bg-opacity-50
              ${activeTabName === tab.tabName && "text-primary"}
            `}
          >
            {i !== 0 && (
              <div className="bg-gray-200 absolute left-0 top-1/2 -translate-y-1/2 bottom-0 w-[1px]"></div>
            )}
            {tab.tabTitle}
          </button>
        ))}
        <div
          ref={sliderRef}
          className="absolute bottom-0 h-[2px] bg-primary transition-[left,width]"
        ></div>
      </div>

      {/* Show left blurred to indicate that we are not at extreme left, if so is the case */}
      {!isAtLeftEnd && (
        <span
          className="absolute left-0 top-0 bottom-0 flex w-16 items-center pl-[1px]"
          style={{
            background:
              "linear-gradient(to left, rgba(255, 255, 255, 0) 0%, rgb(245, 243, 240) 40%, rgb(245, 243, 240) 100%)",
          }}
        >
          <button
            className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-gray-200"
            onClick={() => (tabGroupRef.current.scrollLeft -= 100)}
          >
            <i className="fa-solid fa-angle-left"></i>
          </button>
        </span>
      )}

      {/* Show right blurred to indicate that we are not at extreme right, if so is the case */}
      {!isAtRightEnd && (
        <span
          className="absolute right-0 top-0 bottom-0 flex w-16 items-center justify-end pr-[1px]"
          style={{
            background:
              "linear-gradient(to right, rgba(255, 255, 255, 0) 0%, rgb(245, 243, 240) 40%, rgb(245, 243, 240) 100%)",
          }}
        >
          <button
            className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-gray-200"
            onClick={() => (tabGroupRef.current.scrollLeft += 100)}
          >
            <i className="fa-solid fa-angle-right"></i>
          </button>
        </span>
      )}
    </div>
  );
};

export default TabBar;
