import React from 'react';
import { ArrowLeft, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_E164, createWhatsAppUrl } from '../data/contact';

export type InfoPageKind = 'about' | 'privacy-policy' | 'contact';

const pageCopy: Record<InfoPageKind, { eyebrow: string; title: string; intro: string }> = {
  about: {
    eyebrow: 'ABOUT AJARWAL',
    title: 'Local property guidance, with clarity at every step.',
    intro: 'Ajarwal Real Estate Group helps buyers explore verified property opportunities across Jaipur, with a focus on the Ajmer Road, Mahindra SEZ, Hirapura, Diggi Road and Balawala corridors.'
  },
  'privacy-policy': {
    eyebrow: 'YOUR PRIVACY',
    title: 'Privacy Policy',
    intro: 'This policy explains how Ajarwal Real Estate Group handles information connected with property enquiries, buyer assistance, site visit requests and property listing or partnership requests.'
  },
  contact: {
    eyebrow: 'GET IN TOUCH',
    title: 'Talk to our Jaipur property team.',
    intro: 'Ask about a project, request a site visit, or speak with us about a property partnership. We are available every day from 9:00 AM to 8:00 PM.'
  }
};

export const InfoPage: React.FC<{ page: InfoPageKind }> = ({ page }) => {
  const copy = pageCopy[page];

  return (
    <main className="flex-1 w-full bg-slate-950 text-slate-100 px-4 sm:px-6 py-10 sm:py-16">
      <div className="max-w-4xl mx-auto">
        <a href="/" className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-amber-300 hover:text-amber-200 transition mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to properties
        </a>

        <header className="rounded-3xl border border-amber-500/25 bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/30 p-6 sm:p-10 shadow-2xl">
          <div className="flex items-center gap-2 text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.2em] text-amber-400">
            <ShieldCheck className="w-4 h-4" /> {copy.eyebrow}
          </div>
          <h1 className="mt-4 text-3xl sm:text-5xl font-black leading-tight text-white">{copy.title}</h1>
          <p className="mt-4 max-w-3xl text-sm sm:text-base leading-7 text-slate-300">{copy.intro}</p>
        </header>

        {page === 'about' && (
          <section className="mt-6 grid gap-4 sm:grid-cols-2">
            <article className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 sm:p-6">
              <h2 className="text-lg font-bold text-white">What we do</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">We bring project details, location context and enquiry support together so buyers can compare opportunities and arrange a direct conversation with our team.</p>
            </article>
            <article className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 sm:p-6">
              <h2 className="text-lg font-bold text-white">How we work</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">We share available project records and encourage buyers to review approvals, title documents, measurements and site conditions before making a purchase decision.</p>
            </article>
          </section>
        )}

        {page === 'privacy-policy' && (
          <section className="mt-6 space-y-4">
            {[
              ['Information relevant to property enquiries', 'Depending on how you contact us, you may choose to share your name, phone or WhatsApp number, email address, the property or project you are interested in, preferred location, budget, plot or land size, and questions about approvals or documents. For a site visit, you may also share a preferred date.'],
              ['Landowner and partner enquiries', 'If you ask us to discuss a property listing or partnership, relevant details may include your name and contact number, property location, land or plot size, approval status and expected price. Share ownership papers or identity documents only when they are specifically needed for a transaction review through an agreed channel.'],
              ['How we use enquiry details', 'We use details you provide to respond to your request, discuss project availability and indicative pricing, coordinate a requested site visit, or review a listing or partnership request. We do not use an enquiry as permission to send unrelated promotional messages.'],
              ['When property details may be shared', 'If you ask us to arrange a property discussion or site visit, we may share the minimum relevant enquiry details with the concerned property owner, developer, project representative or site coordinator so they can respond or help arrange it. We do not sell enquiry contact lists.'],
              ['How website forms currently work', 'On this version of the website, the site visit and partner forms show an on-screen confirmation only. They do not send the entered details to an Ajarwal server or save them in a website account. To reach our team, use the phone, email or WhatsApp links on this site.'],
              ['Browser storage and external services', 'The website saves your selected visual theme in your browser storage. It is a display preference and is not used to identify you. If you choose to open WhatsApp, Google Maps, YouTube or your email app, those services handle any information you share with them under their own privacy practices.'],
              ['Keeping and managing information', 'When you contact us directly, we keep relevant enquiry details only as long as needed to handle the request and any related business or legal records. You can ask us to correct or delete information you shared, or withdraw a request, by contacting us. Some records may need to be kept where a legal or transaction record requires it.'],
              ['Your privacy contact', 'For a privacy question, correction or deletion request, contact Ajarwal Real Estate Group at ajarwalrealestategroup@gmail.com or +91 95490 09010. Please do not send passwords, OTPs, bank credentials or payment card details through a property enquiry.'],
              ['Policy updates', 'We may update this notice if our website features or enquiry process changes. The latest version will be published on this page. Last updated: 30 November 2026.']
            ].map(([heading, body]) => (
              <article key={heading} className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 sm:p-6">
                <h2 className="text-base sm:text-lg font-bold text-white">{heading}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-400">{body}</p>
              </article>
            ))}
          </section>
        )}

        {page === 'contact' && (
          <section className="mt-6 grid gap-4 sm:grid-cols-2">
            <article className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 sm:p-6 space-y-4">
              <h2 className="text-lg font-bold text-white">Ajarwal Real Estate Group</h2>
              <p className="flex items-start gap-3 text-sm leading-6 text-slate-300"><MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" /> Jaipur, Rajasthan</p>
              <p className="text-xs text-slate-400">Monday – Sunday · 9:00 AM – 8:00 PM</p>
            </article>
            <article className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 sm:p-6 space-y-3">
              <h2 className="text-lg font-bold text-white">Contact options</h2>
              <a href={`tel:${CONTACT_PHONE_E164}`} className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm font-bold text-amber-200 hover:border-amber-400/60 transition"><Phone className="w-4 h-4" /> {CONTACT_PHONE_DISPLAY}</a>
              <a href="mailto:ajarwalrealestategroup@gmail.com" className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm font-bold text-slate-200 hover:border-amber-400/60 transition"><Mail className="w-4 h-4 text-amber-400" /> Email our team</a>
              <a href={createWhatsAppUrl('Hello Ajarwal Real Estate Group! I would like to know more about your Jaipur properties.')} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-amber-500 to-[#c86446] px-4 py-3 text-sm font-extrabold text-slate-950 hover:brightness-110 transition"><MessageCircle className="w-4 h-4" /> Message on WhatsApp</a>
            </article>
          </section>
        )}
      </div>
    </main>
  );
};
