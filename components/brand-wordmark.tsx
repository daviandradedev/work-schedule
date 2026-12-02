import Image from "next/image";

export function BrandWordmark() {
  return (
    <span className="inline-flex items-center shrink-0" aria-hidden="true">
      <Image
        src="/media/brand/dandrade-dev-light.png"
        alt=""
        width={1115}
        height={112}
        className="block dark:hidden w-auto h-4 object-contain"
        priority
      />
      <Image
        src="/media/brand/dandrade-dev-dark.png"
        alt=""
        width={1115}
        height={112}
        className="hidden dark:block w-auto h-4 object-contain"
        priority
      />
    </span>
  );
}
