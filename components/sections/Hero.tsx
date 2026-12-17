import Image from 'next/image';
import { ArrowIcon, WhatsAppIcon } from '@/components/ui/icons';
import { clients, hero, whatsappUrl } from '@/lib/content';
import HeroMark from './HeroMark';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div>
          <h1>
            Software built
            <br />
            for <em>real</em>
            <br />
            businesses<span className="dot" aria-hidden="true" />
          </h1>
          <p className="lede">{hero.lede}</p>
          <div className="cta">
            <a className="btn" href="#contact">
              Start a project <ArrowIcon />
            </a>
            <a className="link" href={whatsappUrl} target="_blank" rel="noopener">
              <WhatsAppIcon />
              Message us on WhatsApp
            </a>
          </div>
        </div>
        <HeroMark />
      </div>
      <div className="wrap">
        <div className="trust">
          <p>Trusted by teams at</p>
          <div className="logos">
            {clients.map((c) => (
              <Image key={c.alt} className={c.tall ? 'tall' : undefined} src={c.src} alt={c.alt} width={c.width} height={c.height} unoptimized />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
