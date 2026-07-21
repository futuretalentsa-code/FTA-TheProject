import Image from "next/image";
import type { StaffMember } from "./content";
import { Reveal } from "./parts";

type StaffCardProps = {
  member: StaffMember;
  variant: "leadership" | "technical" | "specialist";
  delay?: number;
};

function StaffImage({
  member,
  sizes,
}: {
  member: StaffMember;
  sizes: string;
}) {
  return (
    <Image
      alt={`${member.name}, ${member.role}`}
      className="object-cover grayscale transition-all duration-500 ease-out group-hover:scale-[1.035] group-hover:grayscale-0 group-focus-within:grayscale-0"
      fill
      sizes={sizes}
      src={member.imageUrl}
    />
  );
}

export function StaffCard({ member, variant, delay = 0 }: StaffCardProps) {
  if (variant === "specialist") {
    return (
      <Reveal
        as="article"
        delay={delay}
        className="group grid overflow-hidden rounded-[14px] border border-white/10 bg-white/[0.05] transition-all duration-500 ease-out hover:-translate-y-1 hover:border-fta-gold/45 hover:shadow-[0_20px_60px_rgba(205,164,90,0.1)] focus-within:border-fta-gold/45 sm:grid-cols-[150px_minmax(0,1fr)]"
      >
        <figure className="relative min-h-[230px] overflow-hidden sm:min-h-full">
          <StaffImage member={member} sizes="(min-width: 640px) 150px, 100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent sm:bg-gradient-to-r" />
        </figure>
        <div className="flex flex-col justify-center p-6 sm:p-7">
          <span className="p-meta text-white/45">{member.role}</span>
          <h4 className="mt-2 font-display text-[22px] font-semibold uppercase leading-none text-[#f7f5f0]">
            {member.name}
          </h4>
          {member.bio && (
            <p className="mt-4 translate-y-1 text-[13px] leading-[1.65] text-white/55 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:text-white/70">
              {member.bio}
            </p>
          )}
        </div>
      </Reveal>
    );
  }

  const isLeadership = variant === "leadership";

  return (
    <Reveal
      as="article"
      delay={delay}
      className={`group relative isolate overflow-hidden rounded-[14px] border bg-white/[0.05] transition-all duration-500 ease-out hover:-translate-y-1 hover:border-fta-gold/55 hover:shadow-[0_24px_70px_rgba(205,164,90,0.12)] focus-within:border-fta-gold/55 ${
        isLeadership
          ? "aspect-[4/5] border-fta-gold/25 sm:aspect-[16/10]"
          : "aspect-[4/5] border-white/10"
      }`}
    >
      <StaffImage
        member={member}
        sizes={
          isLeadership
            ? "(min-width: 768px) 720px, 100vw"
            : "(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
        }
      />
      {isLeadership && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-[12%] top-[8%] size-[clamp(180px,34vw,380px)] rounded-full border border-fta-gold/35 bg-fta-gold/[0.06] shadow-[0_0_90px_rgba(205,164,90,0.12)]"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#080706] via-[#080706]/35 to-transparent" />
      <div className={`absolute inset-x-0 bottom-0 ${isLeadership ? "p-7 sm:p-10" : "p-6"}`}>
        <span className="p-meta text-white/55">{member.role}</span>
        <h4
          className={`mt-2 font-display font-semibold uppercase leading-none text-[#f7f5f0] ${
            isLeadership ? "text-[clamp(2rem,5vw,4.2rem)]" : "text-[24px]"
          }`}
        >
          {member.name}
        </h4>
        {member.bio && (
          <p
            className={`max-h-32 translate-y-0 overflow-hidden text-[13.5px] leading-[1.65] text-white/65 opacity-100 transition-all duration-500 ease-out md:mt-0 md:max-h-0 md:translate-y-5 md:opacity-0 md:group-hover:mt-5 md:group-hover:max-h-32 md:group-hover:translate-y-0 md:group-hover:opacity-100 ${
              isLeadership ? "max-w-[58ch]" : ""
            }`}
          >
            {member.bio}
          </p>
        )}
      </div>
    </Reveal>
  );
}
