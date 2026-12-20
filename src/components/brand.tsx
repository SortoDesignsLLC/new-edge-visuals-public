import Image from 'next/image';
import Link from 'next/link';

export default function Brand() {
  return (
    <Link href="/" className="nev-brand" aria-label="New Edge Visuals home">
      <span className="nev-mark">
        <Image src="/images/nev-mark.png" width={320} height={190} alt="" unoptimized />
      </span>
      <Image src="/images/nev-type.png" width={500} height={106} alt="New Edge Visuals" unoptimized />
    </Link>
  );
}
