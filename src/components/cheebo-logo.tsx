import Image from "next/image";

export function CheeboLogo() {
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
