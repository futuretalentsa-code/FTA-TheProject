import Image, { type StaticImageData } from "next/image";
import { Reveal } from "./parts";

type AmbassadorCardProps = {
  ambassador: {
    name: string;
    initials: string;
    image: StaticImageData;
    imageAlt: string;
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
      className="group relative grid overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] shadow-[0_22px_70px_rgba(0,0,0,0.18)] backdrop-blur-sm transition-all duration-500 ease-out hover:-translate-y-1 hover:border-fta-gold/35 hover:shadow-[0_28px_80px_rgba(205,164,90,0.09)] md:grid-cols-[minmax(230px,0.72fr)_minmax(0,1.28fr)]"
    >
      <div className="relative min-h-[390px] overflow-hidden bg-white/[0.035] sm:min-h-[500px] md:min-h-[390px]">
        <Image
          src={ambassador.image}
          alt={ambassador.imageAlt}
          fill
          placeholder="blur"
          sizes="(min-width: 1280px) 370px, (min-width: 768px) 35vw, 100vw"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
        <div className="absolute inset-y-0 right-0 hidden w-px bg-gradient-to-b from-transparent via-fta-gold/45 to-transparent md:block" />
      </div>

      <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
        <div className="mb-5 flex items-center gap-3">
          <span className="size-1.5 rounded-full bg-fta-gold shadow-[0_0_16px_rgba(205,164,90,0.7)]" />
          <span className="p-meta text-white/45">{ambassador.role}</span>
        </div>
        <h3 className="p-h2 text-[#f7f5f0]" style={{ fontSize: "clamp(2rem, 4vw, 3.8rem)" }}>
          {ambassador.name}
        </h3>
        <p className="p-body mt-7 border-l border-fta-gold/60 pl-5 text-white/65 sm:pl-7">
          {ambassador.bio}
        </p>
      </div>
    </Reveal>
  );
}
