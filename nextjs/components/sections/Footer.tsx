import type { CSSProperties } from 'react';
import FootForm from '@/components/ui/FootForm';

/** footer: route notes sign-up form, four links, a large wordmark and legal lines */
export default function Footer() {
  return (
    <footer id="footer" className="foot" data-8b-section="footer">
      <div className="foot-top">
        <FootForm />
        <ul className="foot-links">
          <li>
            <a data-8b-placeholder="social" className="m-link-3" href="https://www.instagram.com/">Instagram</a>
          </li>
          <li>
            <a data-8b-placeholder="social" className="m-link-3" href="https://www.strava.com/">Strava club</a>
          </li>
          <li>
            <a className="m-link-3" href="#faq">Hire terms</a>
          </li>
          <li>
            <a className="m-link-3" href="#visit">Privacy</a>
          </li>
        </ul>
      </div>
      <p className="foot-word m-text-3" style={{ '--len': "7" } as CSSProperties} data-8b-motion="rise" data-8b-split="lines" data-8b-enter="96%">Kitfell</p>
      <div className="foot-legal m-text-8">
        <p>© 2026 Kitfell Kit Hire Ltd · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a>. Registered in England, no. 00000000.</p>
        <p>Hire since 2011, at the foot of Loughrigg.</p>
      </div>
    </footer>
  );
}
