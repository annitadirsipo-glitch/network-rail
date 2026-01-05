// BreadCrumbs.jsx
import { Fragment } from "react";
import { NavLink } from "react-router-dom";      // <-- use router's NavLink
import arrowright from "../../../assets/images/arrowRight.svg";
import style from "./breadCrumbs.module.css";

export default function BreadCrumbs({ breadCrumbsList = [] }) {
  return (
    <section className={style.usermgtcontent}>
      <nav className={style.usermgtbreadcrumb} aria-label="Breadcrumb">
        {breadCrumbsList.map((bc, index) => (
          <Fragment key={bc.id ?? bc.path ?? bc.label ?? index}>
            <NavLink
              to={bc.path}
              className={({ isActive }) => (isActive ? style.active : undefined)}
              aria-current={index === breadCrumbsList.length - 1 ? "page" : undefined}
              tabIndex={bc.isEnable === false ? -1 : 0}
              onClick={e => bc.isEnable === false && e.preventDefault()}
            >
              {bc.label}
            </NavLink>

            {index !== breadCrumbsList.length - 1 && (
              <img src={arrowright} alt="" aria-hidden="true" />
            )}
          </Fragment>
        ))}
      </nav>
    </section>
  );
}
