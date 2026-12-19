import { Reveal } from "./Reveal";

export function SectionHead({ label, title, children }: { label: string; title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <Reveal className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">
      <p className="label">{label}</p>
      <h2 className="h2 mt-5">{title}</h2>
      {children && <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-(--grey)">{children}</p>}
    </Reveal>
  );
}
