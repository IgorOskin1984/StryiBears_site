//Menu.jsx
import React from "react";
import s from "./Menu.module.css";
import { NavLinks } from "../NavLinks/NavLinks";
import { useDispatch } from "react-redux";
import { showMenuTitlesAC } from "../../../Redux/header-toolkitSlice";
import GroupsDropdown from "../Menu_Small_Components/GroupsDropdown";

export const Menu = (props) => {
  const dispatch = useDispatch();

  const onPageItemClick = () => {
    dispatch(showMenuTitlesAC());
  };

  const formatTitle = (name) =>
    name
      .split(" ")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");

  const formatPath = (title) => {
    const words = title
      .split(" ")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1));
    const joined = words.join("");
    return joined.charAt(0).toLowerCase() + joined.slice(1);
  };

  return (
    <nav className={s.menu}>
      <div className={`${s.menuBody} ${props.isToggle ? s.openBodyMenu : ""}`}>
        <ul className={s.menuList}>
          {props.menuTitles.map((title) => {
            const formatted = formatTitle(title);
            const path = formatPath(title);

            if (formatted === "Groups") {
              return (
                <GroupsDropdown
                  key="groups"
                  title="Групи"
                  groupLinks={props.groupLinks}
                  onPageItemClick={onPageItemClick}
                />
              );
            }

            return (
              <NavLinks
                key={path}
                linkPath={path}
                title={formatted}
                onPageItemClick={onPageItemClick}
              />
            );
          })}
        </ul>
      </div>
    </nav>
  );
};
