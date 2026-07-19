import Image from "next/image";

export type StaffMember = {
  name: string;
  role: string;
  imageUrl: string;
  bio: string;
};

type StaffCardProps = {
  member: StaffMember;
  variant?: "featured" | "technical" | "support";
};

export function StaffCard({
  member,
  variant = "technical",
}: StaffCardProps) {
  if (variant === "support") {
    return (
      <article
        className="group grid overflow-hidden rounded-[14px] border border-white/10 bg-white/[0.04] transition duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_16px_45px_rgba(205,164,90,0.12)] focus-visible:border-gold/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/30 sm:grid-cols-[150px_1fr]"
        tabIndex={0}
      >
        <div className="relative min-h-[220px] overflow-hidden sm:min-h-full">
          <Image
            alt={`${member.name}, ${member.role}`}
            className="object-cover grayscale transition duration-500 group-hover:scale-[1.03] group-hover:grayscale-0 group-focus-visible:grayscale-0"
            fill
            sizes="(min-width: 640px) 150px, 100vw"
            src={member.imageUrl}
          />
        </div>
        <div className="flex flex-col justify-center p-6">
          <span className="font-display text-[11px] font-semibold uppercase tracking-[0.17em] text-gold">
            {member.role}
          </span>
          <h3 className="mt-2 font-display text-[21px] font-semibold uppercase leading-tight text-[#f7f5f0]">
            {member.name}
          </h3>
          <p className="mt-3 translate-y-1 text-[13px] leading-[1.65] text-white/50 transition duration-300 group-hover:translate-y-0 group-hover:text-white/65 group-focus-visible:translate-y-0 group-focus-visible:text-white/65">
            {member.bio}
          </p>
        </div>
      </article>
    );
  }

  const featured = variant === "featured";

  return (
    <article
      className={`group relative isolate overflow-hidden rounded-[14px] border bg-white/[0.04] transition duration-300 hover:-translate-y-1 hover:border-gold/70 hover:shadow-[0_20px_55px_rgba(205,164,90,0.14)] focus-visible:border-gold/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/30 ${
        featured ? "aspect-[4/5] border-gold/35 sm:aspect-[16/11]" : "aspect-[4/5] border-white/10"
      }`}
      tabIndex={0}
    >
      <Image
        alt={`${member.name}, ${member.role}`}
        className="object-cover grayscale transition duration-500 group-hover:scale-[1.03] group-hover:grayscale-0 group-focus-visible:grayscale-0"
        fill
        sizes={featured ? "(min-width: 768px) 620px, 100vw" : "(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"}
        src={member.imageUrl}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0b0a09] via-[#0b0a09]/45 to-transparent" />
      <div className={`absolute inset-x-0 bottom-0 ${featured ? "p-7 sm:p-9" : "p-6"}`}>
        <span className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
          {member.role}
        </span>
        <h3
          className={`mt-2 font-display font-semibold uppercase leading-none text-[#f7f5f0] ${
            featured ? "text-[clamp(26px,4vw,40px)]" : "text-[23px]"
          }`}
        >
          {member.name}
        </h3>
        <p className="mt-4 max-h-32 translate-y-0 overflow-hidden text-[13.5px] leading-[1.65] text-white/65 opacity-100 transition-all duration-300 md:mt-0 md:max-h-0 md:translate-y-4 md:opacity-0 md:group-hover:mt-4 md:group-hover:max-h-32 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-visible:mt-4 md:group-focus-visible:max-h-32 md:group-focus-visible:translate-y-0 md:group-focus-visible:opacity-100">
          {member.bio}
        </p>
      </div>
    </article>
  );
}
