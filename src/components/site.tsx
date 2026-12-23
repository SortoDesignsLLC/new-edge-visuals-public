import Brand from './brand';
import Link from 'next/link';
import InstagramLink from './instagram-link';
import { AnimatedService } from './animated-icons';
import Navigation from './navigation';
export const services = ['Photography', 'Videography', 'Drone Media', 'Virtual Tours', 'Floor Plans', 'Brand Content'];
export function ServiceIcon({index}: {index:number}) { return <AnimatedService index={index}/>; }
export function Header({overlay = false}: {overlay?: boolean}) { return <Navigation overlay={overlay}/>; }
export function Footer() {
  return <footer className="signature">
    <div className="edge-wrap">
      <div className="signature-invite">
        <div>
          <Brand/>
          <p>Maryland · Washington, DC · Northern Virginia</p>
          <InstagramLink className="signature-instagram"/>
        </div>
        <div className="signature-actions">
          <Link href="/book" className="signature-book">Book a shoot</Link>
          <Link href="/contact?service=brand-content">Request a brand quote</Link>
        </div>
      </div>
      <div className="signature-base">
        <span>© {new Date().getFullYear()} New Edge Visuals</span>
        <nav aria-label="Footer">
          <Link href="/">Home</Link><Link href="/services">Services</Link><Link href="/packages">Packages</Link>
          <Link href="/portfolio">Our work</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link>
        </nav>
        <a href="#top">Back to top</a>
      </div>
    </div>
  </footer>;
}
