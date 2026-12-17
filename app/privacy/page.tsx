import type { Metadata } from 'next';
import DocHeader from '@/components/layout/DocHeader';
import SiteFooter from '@/components/layout/SiteFooter';
import SvgSprite from '@/components/layout/SvgSprite';
import { site, whatsappUrl } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Privacy policy',
  description: 'How CodeNeuron handles the information you share with us through this website, WhatsApp and email.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <>
      <SvgSprite />
      <DocHeader />
      <main id="main" className="doc">
        <h1>Privacy policy</h1>
        <p className="meta">Last updated 18 December 2026</p>
        <p>How we handle your information depends on how you choose to contact us. Typing in the project form or switching between email and WhatsApp does not send us your draft.</p>
        <h2>Who we are</h2>
        <p>
          CodeNeuron is a software company based in Noida, Uttar Pradesh, India. You can reach us at <a href={`mailto:${site.email}`}>{site.email}</a> or on WhatsApp at <a href={whatsappUrl}>{site.phone}</a>.
        </p>
        <h2>Sending an email enquiry</h2>
        <p>When you select Email and press “Send enquiry”, our website sends your name, email address and message to our server, along with any company, phone number, project type and budget you provide. We check the details and use <a href="https://resend.com/legal/privacy-policy">Resend</a> to deliver the enquiry to our inbox. We use the email address you provide to reply.</p>
        <p>To limit spam, our server temporarily counts submissions using a hashed version of your IP address. We also use a short-lived submission identifier to avoid sending duplicate emails.</p>
        <h2>Using WhatsApp or your email app</h2>
        <p>“Open WhatsApp” passes a draft to WhatsApp with your name, project details and any company and budget you entered. It leaves out the email address and phone number from the email form. We receive the message and your WhatsApp contact details only if you send it in WhatsApp.</p>
        <p>Clicking our email address opens your email app. You decide what to include and when to send. These services process your information under their own privacy policies.</p>
        <h2>When you visit the site</h2>
        <p>We don’t use analytics or advertising trackers. Our hosting provider, <a href="https://vercel.com/legal/privacy-policy">Vercel</a>, processes technical information such as your IP address and the pages you request to serve and protect the site.</p>
        <p>If you switch between light and dark mode, that choice is saved in your own browser so the site remembers it. It is never sent to us.</p>
        <h2>How we use and keep your information</h2>
        <p>We use your information to reply, discuss your project and, if we work together, deliver it. We don’t sell it or share it for marketing.</p>
        <p>The website does not save enquiries in a database. We keep your messages in our inbox or in WhatsApp for as long as we need them for the conversation and any project that follows, or as long as the law requires.</p>
        <h2>Your rights</h2>
        <p>
          You can ask us to show, correct or delete the information we hold about you, including under India&apos;s Digital Personal Data Protection Act, 2023. Write to <a href={`mailto:${site.email}`}>{site.email}</a> and we&apos;ll respond within a reasonable time.
        </p>
        <h2>Changes</h2>
        <p>If we add analytics or anything else that changes how information is handled, we&apos;ll update this page and the date at the top.</p>
      </main>
      <SiteFooter base="/" />
    </>
  );
}
