import Image from "next/image";
import ftaLogo from "@/assets/icons/FTAlogo.jpg";
import { ChangePasswordForm } from "./change-password-form";

/* Same shell as the login page — an admin lands here straight from it on first
   sign-in, so the two screens read as one step, not two different products. */
export default function ChangePasswordPage() {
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
              <h1 className="a-headline">Set your password</h1>
              <p className="a-body a-muted" style={{ marginTop: 4 }}>
                Confirm the password you just used, then choose your own.
              </p>
            </div>
          </div>

          <ChangePasswordForm />

          <p className="a-login-foot">
            At least 8 characters. You won&apos;t be asked for this again.
          </p>
        </div>
        <p className="a-login-note">FUTURE TALENTS ACADEMY · DAMAC HILLS, DUBAI</p>
      </div>
    </div>
  );
}
