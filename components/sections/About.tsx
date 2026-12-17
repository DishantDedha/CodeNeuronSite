import { stagger } from '@/components/ui/stagger';
import { about } from '@/lib/content';
import FocusStatement from './FocusStatement';
import LiveStatus from './LiveStatus';

export default function About() {
  return (
    <section className="sec" id="about" aria-labelledby="about-h">
      <div className="wrap">
        <p className="eyebrow" id="about-h">
          About CodeNeuron
        </p>
        <div className="about-grid">
          <FocusStatement text={about.statement} />
          <div className="about-side">
            {about.paragraphs.map((p, i) => (
              <p key={i} data-r="" style={stagger(i)}>
                {p}
              </p>
            ))}
            <p className="small" data-r="" style={stagger(2)}>
              {about.sectors}
            </p>
            <LiveStatus style={stagger(3)} />
          </div>
        </div>
      </div>
    </section>
  );
}
