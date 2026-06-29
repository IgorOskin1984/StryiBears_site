import React, { Suspense, forwardRef } from "react";
import s from "./Main.module.css";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import GroupsPageContainer from "./Page-Groups/Container_GroupsPage";
import ChildCardContainer from "./Page-Groups/Container_ChildCard";

const renderComponent = (componentName, componentRef) => {
  const folderName = `Page-${componentName}`;
  const fileName = `Container_${componentName}Page`;
  const MyComponent = React.lazy(() => import(`./${folderName}/${fileName}`));
  return <MyComponent ref={componentRef} />;
};

const routerCreater = (arr, componentRef) => {
  return arr.map((title) => {
    const path = `/${title}`;
    const componentName = title[0].toUpperCase() + title.slice(1);
    return (
      <Route
        key={title}
        path={path}
        element={
          <Suspense fallback={<div>Завантаження...</div>}>
            {renderComponent(componentName, componentRef)}
          </Suspense>
        }
      />
    );
  });
};

const Main = forwardRef((props, ref) => {
  return (
    <div className={s.mainPage + " " + s.container}>
      <Routes>
        <Route
          path="/"
          element={
            <Suspense fallback={<div>Завантаження...</div>}>
              <Navigate to="home" />
            </Suspense>
          }
        />

        {/* Маршрути для груп — окремо від динамічного роутера */}
        <Route path="/groups/:slug" element={<GroupsPageContainer />} />
        <Route
          path="/groups/:slug/child/:childId"
          element={<ChildCardContainer />}
        />

        {routerCreater(props.headerLinks, ref)}
      </Routes>
    </div>
  );
});

export default Main;
