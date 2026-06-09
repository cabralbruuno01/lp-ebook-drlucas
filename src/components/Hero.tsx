import Image from "next/image";
import Link from "next/link";

function Arrow({ width, height }: { width: number; height: number }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 18 11"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1 5.5H17M17 5.5L11.5 1M17 5.5L11.5 10"
        stroke="#4C4F30"
        strokeWidth="0.99"
      />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative isolate min-h-screen overflow-hidden">
      <Image
        src="/mockups/hero-bg.jpg"
        alt=""
        fill
        priority
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#13140B]/0 to-[#13140B]" />

      <div className="relative flex min-h-screen flex-col justify-end gap-8 px-6 pb-16 lg:flex-row lg:items-end lg:justify-start lg:gap-[154px] lg:pb-[113px] lg:pl-[242px]">
        <h1 className="font-heading text-5xl leading-[1.1] text-cream sm:text-6xl lg:w-[724.22px] lg:flex-shrink-0 lg:text-[89px] lg:leading-[93.45px]">
          Resolva seu problema com TDAH em até 5 dias.
        </h1>

        <div className="flex flex-col items-start gap-10">
          <p className="text-lg leading-relaxed text-cream/80 lg:w-[549.76px] lg:text-[22px] lg:leading-[35.2px]">
            Conheça um sistema capaz de destravar completamente a vida de um
            adulto com TDAH. Criado e Validado a partir de anos estudando
            produtividade humana e comportamento neurobiológico real do
            cérebro.
          </p>

          <Link
            href="#cta"
            className="inline-flex items-center justify-center gap-3 rounded-full bg-gold p-7 text-[16px] font-semibold leading-[14.4px] text-olive transition-colors hover:bg-cream"
          >
            Quero destravar minha vida agora
            <Arrow width={17.4} height={10.15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
