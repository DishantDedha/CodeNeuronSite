import { stagger } from '@/components/ui/stagger';
import { faqs, whatsappUrl } from '@/lib/content';

export default function Faq() {
  return (
    <section className="sec faq" id="faq" aria-labelledby="faq-h">
      <div className="wrap faq-grid">
        <div>
          <p className="eyebrow" data-r="">
            FAQ
          </p>
          <h2 className="h2" id="faq-h" data-r="" style={stagger(1)}>
            Questions we get <em>asked</em>.
          </h2>
          <p className="note" data-r="" style={stagger(2)}>
            Something else?{' '}
            <a className="link" href={whatsappUrl} target="_blank" rel="noopener">
              Ask us on WhatsApp
            </a>
          </p>
        </div>
        <div>
          {faqs.map((f, i) => (
            <details key={f.q} data-r="" style={stagger(i % 3)}>
              <summary>
                {f.q}
                <i aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
