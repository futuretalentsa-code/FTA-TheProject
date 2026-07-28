import Image from "next/image";
import ftaLogo from "@/assets/icons/FTAlogo.jpg";
import { LoginForm } from "./login-form";

export default function LoginPage() {
  return (
    <div className="a-login">
      <div>
        <div className="a-login-card">
          <div className="a-login-head">
            <span className="a-login-crest">
              <Image
                src={ftaLogo}
                alt="Future Talents Academy"
                width={62}
                height={62}
                style={{ objectFit: "cover" }}
              />
            </span>
            <div>
              <h1 className="a-headline">Admin log in</h1>
              <p className="a-body a-muted" style={{ marginTop: 4 }}>
                Future Talents Academy
              </p>
            </div>
          </div>

          <LoginForm />

          <p className="a-login-foot">Staff access only. Sessions end when you close the window.</p>
        </div>
        <p className="a-login-note">FUTURE TALENTS ACADEMY · DAMAC HILLS, DUBAI</p>
      </div>
    </div>
  );
}
