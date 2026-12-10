import Image from "next/image";

export function CheeboLogo({ transparent = false }: { transparent?: boolean }) {
  if (transparent) {
    return (
      <Image
        src="/images/cheebo-logo-transparent.png"
        alt="Cheebo"
        width={390}
        height={120}
        sizes="(min-width: 64rem) 137px, 104px"
        preload
        className="h-8 w-auto lg:h-[42px]"
      />
    );
  }

  return (
    <Image
      src="/images/cheebo-logo.png"
      alt="Cheebo"
      width={1448}
      height={1086}
      sizes="128px"
      className="h-10 w-32 rounded-md object-cover"
    />
  );
}
