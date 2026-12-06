import { useCallback, useEffect, useState } from "react";
import { daftarPerangkat, keluarkanPerangkat, keluarkanSemuaLain } from "../../../services/settingsService";
import { useCmsText } from "../../../hooks/useCmsText";

function SessionsCard() {
  const t = useCmsText();
  const [sessions, setSessions] = useState([]);
  const reload = useCallback(() => daftarPerangkat().then((list) => setSessions([...list])), []);

  useEffect(() => {
    reload();
  }, [reload]);

  return (
    <section className="cms-card" aria-labelledby="set-sessions">
      <div>
        <h2 id="set-sessions">{t("sessions")}</h2>
        <p className="cms-muted">{t("sessionsIntro")}</p>
      </div>
      <ul className="cms-list">
        {sessions.map((s) => (
          <li key={s.id} className="cms-list-row">
            <div className="cms-list-main">
              <strong>{s.device}</strong>
              <span className="cms-muted">{s.place}</span>
            </div>
            {s.current ? (
              <span className="cms-badge cms-badge-published">{t("thisDevice")}</span>
            ) : (
              <button type="button" className="cms-button is-small" onClick={() => keluarkanPerangkat(s.id).then(reload)}>{t("logoutDevice")}</button>
            )}
          </li>
        ))}
      </ul>
      {sessions.length > 1 && (
        <button type="button" className="cms-link-button" onClick={() => keluarkanSemuaLain().then(reload)}>{t("logoutOthers")}</button>
      )}
    </section>
  );
}

export default SessionsCard;
