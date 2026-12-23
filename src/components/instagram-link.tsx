import { Instagram } from 'lucide-react';

export default function InstagramLink({ className, onClick, label = 'Follow us on Instagram' }: {
  className: string;
  onClick?: () => void;
  label?: string;
}) {
  return (
    <a className={className} href="https://www.instagram.com/newedgevisuals/"
      target="_blank" rel="noopener noreferrer" onClick={onClick}>
      <Instagram size={23} strokeWidth={1.8} aria-hidden="true"/>
      {label}
    </a>
  );
}
