// ChildCard.jsx
import React, { useEffect } from "react";
import { useParams, NavLink } from "react-router-dom";
import s from "./ChildCard.module.css";

const ChildCard = ({ groups, children, status, loadGroups, loadChildren }) => {
  const { slug, childId } = useParams();

  useEffect(() => {
    if (status === "idle") {
      loadGroups();
      loadChildren();
    }
  }, [status]);

  if (status === "loading")
    return <div className={s.loading}>Завантаження...</div>;
  if (status === "error")
    return <div className={s.error}>Помилка завантаження</div>;

  const child = children.find((c) => String(c.id) === String(childId));

  if (!child) return <div className={s.loading}>Дитину не знайдено</div>;

  const metrics = [
    { label: "Зріст", value: child.height, unit: "см" },
    { label: "Вага", value: child.weight, unit: "кг" },
    { label: "Підтягування", value: child.pullUps, unit: "разів" },
    { label: "Віджимання", value: child.pushUps, unit: "разів" },
    { label: "Стрибок у довжину", value: child.longJump, unit: "см" },
    { label: "Прес", value: child.pressReps, unit: "разів" },
    { label: "Човниковий біг", value: child.shuttleRun, unit: "сек" },
  ];

  return (
    <div className={s.page}>
      <div className={s.container}>
        <NavLink to={`/groups/${slug}`} className={s.backLink}>
          ← Назад до групи
        </NavLink>

        <div className={s.profile}>
          <div className={s.photoBlock}>
            {child.photo ? (
              <img
                src={child.photo}
                alt={child.firstName}
                className={s.photo}
              />
            ) : (
              <div className={s.photoPlaceholder}>👤</div>
            )}
          </div>

          <div className={s.info}>
            <h1 className={s.name}>
              {child.lastName} {child.firstName}
            </h1>
            <p className={s.year}>
              Рік народження: <strong>{child.birthYear}</strong>
            </p>

            <div className={s.metricsGrid}>
              {metrics.map((m) =>
                m.value !== null && m.value !== undefined ? (
                  <div key={m.label} className={s.metricCard}>
                    <span className={s.metricValue}>{m.value}</span>
                    <span className={s.metricUnit}>{m.unit}</span>
                    <span className={s.metricLabel}>{m.label}</span>
                  </div>
                ) : null,
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChildCard;
