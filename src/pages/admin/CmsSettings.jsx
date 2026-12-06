import CmsLayout from "../../components/admin/CmsLayout";
import ProfileCard from "../../components/admin/settings/ProfileCard";
import LanguageCard from "../../components/admin/settings/LanguageCard";
import SecurityCard from "../../components/admin/settings/SecurityCard";
import NotificationPrefsCard from "../../components/admin/settings/NotificationPrefsCard";
import SessionsCard from "../../components/admin/settings/SessionsCard";
import { useCmsText } from "../../hooks/useCmsText";
import "../../components/admin/CmsPages.css";

function CmsSettings() {
  const t = useCmsText();
  return (
    <CmsLayout>
      <div>
        <h1>{t("settings")}</h1>
        <p className="cms-muted">{t("settingsIntro")}</p>
      </div>
      <ProfileCard />
      <LanguageCard />
      <SecurityCard />
      <NotificationPrefsCard />
      <SessionsCard />
    </CmsLayout>
  );
}

export default CmsSettings;
