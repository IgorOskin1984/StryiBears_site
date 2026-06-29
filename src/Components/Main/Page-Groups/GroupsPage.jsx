// GroupsPage.jsx
import React, { useEffect } from "react";
import { useParams, NavLink } from "react-router-dom";
import s from "./GroupsPage.module.css";

const GroupsPage = ({ groups, children, status, loadGroups, loadChildren }) => {
  const { slug } = useParams(); // 'junior' | 'middle' | 'big'

  useEffect(() => {
    if (status === "idle") {
      loadGroups();
      loadChildren();
    }
  }, [status]);

  if (status === "loading")
    return <div className={s.loading}>Завантаження...</div>;
  if (status === "error")
    return <div className={s.error}>Помилка завантаження даних</div>;

  const currentGroup = groups.find((g) => g.slug === slug);
  const groupChildren = children.filter((c) => {
    const currentGroupData = groups.find((g) => g.slug === slug);
    return currentGroupData && c.groupId === currentGroupData.id;
  });

  if (!currentGroup) return <div className={s.loading}>Групу не знайдено</div>;

  return (
    <div className={s.page}>
      <div className={s.container}>
        <h1 className={s.title}>{currentGroup.name}</h1>
        <p className={s.description}>{currentGroup.description}</p>
        <p className={s.coach}>
          Тренер: <strong>{currentGroup.coachNam}</strong>
        </p>

        <div className={s.grid}>
          {groupChildren.length === 0 && (
            <p className={s.empty}>У цій групі поки немає дітей</p>
          )}
          {groupChildren.map((child) => (
            <NavLink
              key={child.id}
              to={`/groups/${slug}/child/${child.id}`}
              className={s.card}
            >
              {child.photo ? (
                <img
                  src={child.photo}
                  alt={child.firstName}
                  className={s.photo}
                />
              ) : (
                <div className={s.photoPlaceholder}>👤</div>
              )}
              <div className={s.cardInfo}>
                <h3 className={s.childName}>
                  {child.lastName} {child.firstName}
                </h3>
                <p className={s.childYear}>Рік народження: {child.birthYear}</p>
              </div>
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GroupsPage;
