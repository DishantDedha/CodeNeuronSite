import { WhatsAppIcon } from '@/components/ui/icons';
import { whatsappUrl } from '@/lib/content';

export default function WhatsAppButton() {
  return (
    <a className="wa" href={whatsappUrl} target="_blank" rel="noopener" aria-label="Chat with CodeNeuron on WhatsApp">
      <WhatsAppIcon />
    </a>
  );
}
