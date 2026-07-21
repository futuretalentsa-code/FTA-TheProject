import Image from "next/image";
import ftaLogo from "@/assets/icons/FTAlogo.jpg";
import { LoginForm } from "./login-form";

export default function LoginPage() {
  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: "1.5rem" }}>
      <div className="a-card" style={{ width: "100%", maxWidth: 400, padding: "clamp(1.75rem, 4vw, 2.75rem)" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, marginBottom: 28 }}>
          <Image
            src={ftaLogo}
            alt="Future Talents Academy"
            width={56}
            height={56}
            style={{ borderRadius: "50%", objectFit: "cover" }}
          />
          <div style={{ textAlign: "center" }}>
            <h1 className="a-headline">Admin sign in</h1>
            <p className="a-body a-muted" style={{ marginTop: 4 }}>
              Future Talents Academy
            </p>
          </div>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
