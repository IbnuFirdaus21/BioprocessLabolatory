import { NavLink } from "react-router-dom";
import "./Practical.css";

const tabClass = ({ isActive }) => `practical-pill${isActive ? " is-active" : ""}`;

function ScheduleTabs() {
  return (
    <nav className="practical-row" aria-label="Schedule sections">
      <NavLink to="/practical-schedules" end className={tabClass}>
        Schedules
      </NavLink>
      <NavLink to="/practical-schedules/teams" className={tabClass}>
        Teams
      </NavLink>
    </nav>
  );
}

export default ScheduleTabs;
