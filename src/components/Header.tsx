import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "Sobre", href: "#sobre" },
  { label: "Abordagem", href: "#abordagem" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Contato", href: "#contato" },
];

function Arrow({ width, height }: { width: number; height: number }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1 6H11M11 6L6.5 1.5M11 6L6.5 10.5"
        stroke="#4C4F30"
        strokeWidth="0.99"
      />
    </svg>
  );
}

export default function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-6 lg:px-[250px] lg:py-12">
      <Image
        src="/logo/Preto.svg"
        alt="Dr.André Lucas"
        width={204}
        height={28}
        className="h-[36px] w-auto"
        priority
      />

      <nav className="hidden items-center md:flex">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-full px-[18px] py-4 text-[16px] font-medium leading-[14.4px] text-olive transition-colors hover:text-olive/70"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <Link
        href="#cta"
        className="inline-flex h-[58px] w-[142.02px] items-center justify-center gap-3 rounded-full bg-[#F9E3C2] text-[16px] font-semibold leading-[14.4px] text-olive transition-colors hover:bg-cream"
      >
        Agendar
        <Arrow width={10.39} height={11.11} />
      </Link>
    </header>
  );
}
