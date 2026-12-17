import { stagger } from '@/components/ui/stagger';
import { site, whatsappUrl } from '@/lib/content';
import LeadForm from './LeadForm';

export default function Contact() {
  return (
    <section className="sec contact" id="contact" aria-labelledby="contact-h">
      <div className="wrap contact-grid">
        <div>
          <p className="eyebrow" data-r="">
            Contact
          </p>
          <h2 className="h2" id="contact-h" data-r="" style={stagger(1)}>
            Tell us what you&apos;re <em>building</em>.
          </h2>
          <p className="note" data-r="" style={stagger(2)}>
            Whether it&apos;s a web platform, a mobile app, an AI agent or a full SaaS product, we&apos;d love to hear about it. We reply within one business day.
          </p>
          <dl className="cdl" data-r="" style={stagger(3)}>
            <div>
              <dt>WhatsApp</dt>
              <dd>
                <a href={whatsappUrl} target="_blank" rel="noopener">
                  {site.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </dd>
            </div>
            <div>
              <dt>Hours</dt>
              <dd>{site.hours}</dd>
            </div>
            <div>
              <dt>Office</dt>
              <dd>{site.office}</dd>
            </div>
          </dl>
        </div>
        <LeadForm style={stagger(2)} />
      </div>
    </section>
  );
}
