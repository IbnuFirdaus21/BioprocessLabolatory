import { useEffect, useState } from "react";
import Toggle from "../Toggle";
import { ambilPrefNotifikasi, simpanPrefNotifikasi } from "../../../services/settingsService";
import { useCmsText } from "../../../hooks/useCmsText";

const OPTIONS = [
  ["messages", "Student messages", "Email me when a student sends a message."],
  ["files", "Published files", "Notify me when a file is published or unpublished."],
  ["weekly", "Weekly summary", "Receive a weekly summary of activity in the CMS."],
  ["security", "Security alerts", "Alert me about new sign-ins to my account."],
];

function NotificationPrefsCard() {
  const t = useCmsText();
  const [prefs, setPrefs] = useState(null);

  useEffect(() => {
    ambilPrefNotifikasi().then(setPrefs);
  }, []);

  function change(key, on) {
    const next = { ...prefs, [key]: on };
    setPrefs(next);
    simpanPrefNotifikasi(next);
  }

  return (
    <section className="cms-card" aria-labelledby="set-notifications">
      <div>
        <h2 id="set-notifications">{t("notifications")}</h2>
        <p className="cms-muted">{t("notificationsIntro")}</p>
      </div>
      {prefs && OPTIONS.map(([key, title, hint]) => (
        <div key={key} className="cms-pref">
          <div>
            <strong>{title}</strong>
            <span className="cms-muted">{hint}</span>
          </div>
          <Toggle checked={prefs[key]} onChange={(on) => change(key, on)} label={title} labelHidden />
        </div>
      ))}
    </section>
  );
}

export default NotificationPrefsCard;
