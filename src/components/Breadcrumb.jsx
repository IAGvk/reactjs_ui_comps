import { navData } from "@/constants/data";
import React, { useState, useEffect } from "react";
import { useLocation, NavLink } from "react-router-dom";

const elements = [
  <div key={0}>
    <i className="fa-solid fa-home"></i>
  </div>,
  <div key={2}>Projects</div>,
  <div key={3} className="text-violet-500">
    Project 1
  </div>,
];

const Separator = () => {
  return (
    <div className="text-slate-900 text-xs inline ml-1">
      <i className="fa-solid fa-angle-right"></i>
    </div>
  );
};

const Breadcrumb = () => {
  const location = useLocation();
  const locationName = location.pathname;

  const [isHide, setIsHide] = useState(null);
  const [groupTitle, setGroupTitle] = useState("");

  useEffect(() => {
    const currentMenuItem = navData.find((item) => item.path === locationName);
    const currentChild = navData.find((item) =>
      item.child?.find((child) => child.childLink === locationName)
    );

    if (currentMenuItem) {
      setIsHide(currentMenuItem.isHide);
    } else if (currentChild) {
      setIsHide(currentChild?.isHide || false);
      setGroupTitle(currentChild?.title);
    }
  }, [location, locationName]);

  return (
    <>
      {!isHide ? (
        <div className="flex gap-3 rounded-[4px] w-fit bg-white px-3 py-2 text-gray-700 text-sm font-semibold shadow-md mb-3">
          <ul className="flex space-x-2 items-center">
            <li>
              <NavLink to="/">
                <i className="fa-solid fa-home"></i>
              </NavLink>
              <Separator />
            </li>
            {groupTitle && (
              <li>
                <button type="button">{groupTitle}</button>
                <Separator />
              </li>
            )}
            <li className="capitalize">{locationName.replace("/", "").replaceAll("-", " ")}</li>
          </ul>
          {/* {navData.map((elem, idx) => ( */}
          {/* <div key={idx} className="flex items-center gap-3">
                  {idx !== 0 && <Separator />}
                  {elem}
                </div> */}
          {/* ))} */}
        </div>
      ) : null}
    </>
  );
};

export default Breadcrumb;
