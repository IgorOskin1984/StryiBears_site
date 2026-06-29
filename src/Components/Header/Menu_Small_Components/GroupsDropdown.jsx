import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import s from "./GroupsDropdown.module.css";

const GroupsDropdown = ({ title, groupLinks, onPageItemClick }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <li
      className={s.dropdownItem}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <span className={s.dropdownTitle}>{title}</span>
      {isOpen && (
        <ul className={s.dropdownList}>
          {groupLinks.map((group) => (
            <li key={group.slug}>
              <NavLink
                to={`/groups/${group.slug}`}
                className={s.dropdownLink}
                onClick={onPageItemClick}
              >
                {group.title}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
};

export default GroupsDropdown;
