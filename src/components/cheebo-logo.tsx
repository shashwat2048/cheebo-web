import Image from "next/image";

export function CheeboLogo({ transparent = false }: { transparent?: boolean }) {
  if (transparent) {
    return (
      <Image
        src="/images/cheebo-logo-transparent.png"
        alt="Cheebo"
        width={390}
        height={120}
        sizes="104px"
        preload
        className="h-8 w-auto"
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
