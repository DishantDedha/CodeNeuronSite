import { stagger } from '@/components/ui/stagger';
import { serviceArt } from '@/lib/generated/svg';
import { services } from '@/lib/content';
import ServiceList from './ServiceList';

export default function Services() {
  return (
    <section className="sec" id="services" style={{ paddingTop: 0 }} aria-labelledby="svc-h">
      <div className="wrap">
        <div className="head">
          <div>
            <p className="eyebrow" data-r="">
              Services
            </p>
            <h2 className="h2" id="svc-h" data-r="" style={stagger(1)}>
              We build the software your business <em>runs</em> on.
            </h2>
          </div>
          <p className="note" data-r="" style={stagger(2)}>
            Design, engineering, testing and deployment under one roof. Nothing gets handed to an outside team halfway through.
          </p>
        </div>
        <ServiceList services={services} art={serviceArt} />
      </div>
    </section>
  );
}
