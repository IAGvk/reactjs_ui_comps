import React from "react";
import logo from "@assets/logo.webp";
import { navData } from "@/constants/data";
import { NavLink } from "react-router-dom";
import { Icon } from "@iconify/react";

function SideNav() {
  return (
    <div className="fixed z-10 top-0 left-0 bottom-0 w-64 px-2 py-5 bg-primary flex flex-col gap-5 items-center">
      <img src={logo} alt="logo" className=" max-h-20 px-8 invert" />

      <ul className="space-y-1.5 w-full">
        {navData.map((elem, i) => (
          <li key={i}>
            <NavLink
              to={elem.path ?? ""}
              className={({ isActive }) =>
                `flex items-center gap-2 text-base px-4 py-1.5 font-medium  ${
                  isActive ? "bg-secondary text-primary bg-opacity-90" : "text-secondary"
                } hover:bg-secondary hover:text-primary rounded-md`
              }
            >
              {elem.icon && <Icon icon={elem.icon} height={22} />}{" "}
              <span>{elem.title}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SideNav;
