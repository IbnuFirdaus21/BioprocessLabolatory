import Toggle from "../Toggle";
import { setCmsLanguage, useCmsLanguage } from "../../../services/settingsService";
import { useCmsText } from "../../../hooks/useCmsText";

function LanguageCard() {
  const t = useCmsText();
  const language = useCmsLanguage();
  return (
    <section className="cms-card" aria-labelledby="set-language">
      <div>
        <h2 id="set-language">{t("language")}</h2>
        <p className="cms-muted">{t("languageIntro")}</p>
      </div>
      <div className="cms-row cms-lang">
        <span>English</span>
        <Toggle checked={language === "id"} onChange={(on) => setCmsLanguage(on ? "id" : "en")} label="Use Bahasa Indonesia" labelHidden />
        <span>Bahasa Indonesia</span>
      </div>
      <p className="cms-muted">Only the menu and Settings are translated so far.</p>
    </section>
  );
}

export default LanguageCard;
