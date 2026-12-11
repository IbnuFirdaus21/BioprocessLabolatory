// Tombol lonceng dan daftar notifikasi di bar atas CMS
import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { daftarNotifikasi, tandaiDibaca, tandaiSemuaDibaca } from "../../services/notificationService";
import { timeAgo } from "../../utils/timeAgo";
import "./CmsNotifications.css";
import Icon from "./Icon";

function NotificationBell() {
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  const unread = items.filter((item) => !item.read).length;

  const reload = useCallback(() => daftarNotifikasi().then(setItems), []);

  useEffect(() => {
    reload();
  }, [reload]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onClick = (e) => box.current && !box.current.contains(e.target) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div className="cms-bell" ref={box}>
      <button
        type="button"
        className="cms-bell-button"
        aria-label={`Notifications, ${unread} new`}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0" />
        </svg>
        {unread > 0 && <span className="cms-bell-count">{unread}</span>}
      </button>

      {open && (
        <section className="cms-bell-panel" aria-label="Notifications">
          <header>
            <h2>
              Notifications {unread > 0 && <span className="cms-badge cms-badge-draft">{unread} new</span>}
            </h2>
            <button type="button" aria-label="Mark all as read" onClick={() => tandaiSemuaDibaca().then(reload)}><Icon name="check2-all" /></button>
            <Link to="/admin/settings" aria-label="Notification settings" onClick={() => setOpen(false)}><Icon name="gear" /></Link>
            <button type="button" aria-label="Close" onClick={() => setOpen(false)}><Icon name="x-lg" /></button>
          </header>
          {items.length === 0 && <p className="cms-empty">No notifications.</p>}
          <ul>
            {items.map((item) => (
              <li key={item.id} className={item.read ? "" : "is-unread"}>
                <strong>{item.title}</strong>
                <span>{item.body}</span>
                <time dateTime={item.at}>{timeAgo(item.at)}</time>
                <button type="button" onClick={() => tandaiDibaca(item.id).then(reload)}>
                  {item.read ? "View full notification" : "Mark as read"}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

export default NotificationBell;
