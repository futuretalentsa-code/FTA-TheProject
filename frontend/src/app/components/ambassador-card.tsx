import { Reveal } from "./parts";

type AmbassadorCardProps = {
  ambassador: {
    name: string;
    initials: string;
    role: string;
    bio: string;
  };
  delay?: number;
};

export function AmbassadorCard({
  ambassador,
  delay = 0,
}: AmbassadorCardProps) {
  return (
    <Reveal
      as="article"
      delay={delay}
      className="group relative grid overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] shadow-[0_22px_70px_rgba(0,0,0,0.18)] backdrop-blur-sm transition-all duration-500 ease-out hover:-translate-y-1 hover:border-[#e2c044]/35 hover:shadow-[0_28px_80px_rgba(226,192,68,0.09)] md:grid-cols-[minmax(230px,0.72fr)_minmax(0,1.28fr)]"
    >
      <div className="relative flex min-h-[290px] items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_34%,rgba(226,192,68,0.23),rgba(255,255,255,0.035)_44%,transparent_72%)] md:min-h-[390px]">
        <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(135deg,transparent_0%,transparent_48%,rgba(226,192,68,0.2)_49%,transparent_50%)] [background-size:24px_24px]" />
        <span className="p-numeral relative text-[clamp(6rem,14vw,10rem)] text-white/[0.08] transition-all duration-500 ease-out group-hover:scale-105 group-hover:text-[#e2c044]/15">
          {ambassador.initials}
        </span>
        <div className="absolute inset-y-0 right-0 hidden w-px bg-gradient-to-b from-transparent via-[#e2c044]/45 to-transparent md:block" />
      </div>

      <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
        <div className="mb-5 flex items-center gap-3">
          <span className="size-1.5 rounded-full bg-[#e2c044] shadow-[0_0_16px_rgba(226,192,68,0.7)]" />
          <span className="p-meta text-white/45">{ambassador.role}</span>
        </div>
        <h3 className="p-h2 text-[#f7f5f0]" style={{ fontSize: "clamp(2rem, 4vw, 3.8rem)" }}>
          {ambassador.name}
        </h3>
        <p className="p-body mt-7 border-l border-[#e2c044]/60 pl-5 text-white/65 sm:pl-7">
          {ambassador.bio}
        </p>
      </div>
    </Reveal>
  );
}
