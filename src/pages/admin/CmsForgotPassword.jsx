import { useState } from "react";
import AuthShell from "../../components/admin/auth/AuthShell";
import EmailStep from "../../components/admin/auth/EmailStep";
import CodeStep from "../../components/admin/auth/CodeStep";
import NewPasswordStep from "../../components/admin/auth/NewPasswordStep";
import DoneStep from "../../components/admin/auth/DoneStep";
import "../../components/admin/CmsForms.css";

// Empat langkah: email → kode → kata sandi baru → selesai
function CmsForgotPassword() {
  const [step, setStep] = useState("email");
  const [email, setEmail] = useState("");

  return (
    <AuthShell>
      {step === "email" && <EmailStep onSent={(value) => { setEmail(value); setStep("code"); }} />}
      {step === "code" && <CodeStep email={email} onVerified={() => setStep("password")} onBack={() => setStep("email")} />}
      {step === "password" && <NewPasswordStep onDone={() => setStep("done")} />}
      {step === "done" && <DoneStep />}
    </AuthShell>
  );
}

export default CmsForgotPassword;
