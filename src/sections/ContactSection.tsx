import React from 'react';
import {
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  User,
} from 'lucide-react';
import { eventConfig } from '../config/event.config';

interface CrewContact {
  passNumber: string;
  unitCode: string;
  name: string;
  role: string;
  phone: string;
  telHref: string;
  whatsappHref: string;
  topics: string;
  photoUrl?: string;
}

const CREW_CONTACTS: CrewContact[] = [
  {
    passNumber: 'PASS 01',
    unitCode: 'AIT',
    name: 'M Hannah Felin',
    role: 'General Secretary, AIT',
    phone: '+91 73050 66339',
    telHref: 'tel:+917305066339',
    whatsappHref: 'https://wa.me/917305066339',
    topics: '[TO BE ADDED]',
  },
  {
    passNumber: 'PASS 02',
    unitCode: 'CSI',
    name: 'Sharvesh CM',
    role: 'Joint Secretary, CSI',
    phone: '+91 63835 53774',
    telHref: 'tel:+916383553774',
    whatsappHref: 'https://wa.me/916383553774',
    topics: '[TO BE ADDED]',
  },
];

const VENUE_MAP_URL = eventConfig.venue.googleMapsQueryUrl;
const VENUE_DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=Sri+Venkateswara+College+of+Engineering+SVCE+Sriperumbudur';

export const ContactSection: React.FC = () => {
  return (
    <section
      id="contact"
      aria-labelledby="contact-crew-heading"
      className="script-library-body w-full border-y-4 border-[#17120E] bg-[#E9DFC8] text-[#17120E]"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        {/* Section header */}
        <header className="border-b-2 border-[#17120E] pb-5">
          <p className="inline-block bg-[#A8201A] px-2.5 py-0.5 text-xs font-semibold text-[#E9DFC8]">
            Production Office · Crew Directory
          </p>
          <h2
            id="contact-crew-heading"
            className="script-library-heading mt-2 text-4xl leading-[1.02] text-[#17120E] sm:text-5xl"
          >
            Contact the Crew
          </h2>
          <p className="mt-2 max-w-[65ch] text-base leading-6 text-[#17120E]">
            Reach the student organisers directly by phone or WhatsApp, or use
            the venue strip below for directions to SVCE, Sriperumbudur.
          </p>
        </header>

        {/* Two crew ID passes: side by side on desktop, stacked on mobile */}
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          {CREW_CONTACTS.map((member) => (
            <article
              key={member.passNumber}
              aria-label={`Crew ID pass for ${member.name}`}
              className="flex flex-col border-2 border-[#17120E] bg-[#E9DFC8]"
            >
              {/* Lanyard slot + red pass header */}
              <div className="border-b-2 border-[#17120E] bg-[#A8201A] px-5 pb-4 pt-3 text-[#E9DFC8]">
                <div
                  className="mx-auto mb-3 h-2.5 w-16 border-2 border-[#17120E] bg-[#E9DFC8]"
                  aria-hidden="true"
                />
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-bold text-[#E9DFC8]">
                    Crew ID · Hackit 5.0
                  </span>
                  <span className="bg-[#17120E] px-2 py-0.5 text-xs font-bold tabular-nums text-[#C8932F]">
                    {member.passNumber}
                  </span>
                </div>
              </div>

              {/* Pass body: photo area + details */}
              <div className="flex-1 p-5 sm:p-6">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                  {/* Photo area */}
                  <div className="shrink-0">
                    {member.photoUrl ? (
                      <img
                        src={member.photoUrl}
                        alt={`Portrait of ${member.name}`}
                        className="h-36 w-28 border-2 border-[#17120E] object-cover"
                      />
                    ) : (
                      <div
                        className="flex h-36 w-28 flex-col items-center justify-center gap-2 border-2 border-dashed border-[#17120E] bg-[#DFD3B6] p-2 text-center text-[#17120E]"
                        aria-label={`Photo placeholder for ${member.name}`}
                      >
                        <User className="h-8 w-8" aria-hidden="true" />
                        <span className="text-xs font-bold leading-tight">
                          Photo
                          <br />
                          [TO BE ADDED]
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Identity & topics */}
                  <div className="min-w-0 flex-1">
                    <span className="inline-block border border-[#17120E] bg-[#C8932F] px-2 py-0.5 text-xs font-bold text-[#17120E]">
                      Unit: {member.unitCode}
                    </span>

                    <h3 className="script-library-heading mt-2.5 text-3xl leading-[1.06] text-[#17120E] sm:text-4xl">
                      {member.name}
                    </h3>

                    <p className="mt-1 text-base font-semibold text-[#17120E]">
                      {member.role}
                    </p>

                    <p className="mt-2 text-sm font-bold tabular-nums text-[#17120E]">
                      {member.phone}
                    </p>

                    <div className="mt-4 border-t border-[#17120E]/25 pt-3">
                      <p className="text-xs font-bold text-[#17120E]">
                        Ask me about
                      </p>
                      <p className="mt-1 text-sm font-medium text-[#17120E]">
                        {member.topics}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Large Call and WhatsApp buttons */}
              <div className="grid grid-cols-1 gap-3 border-t-2 border-[#17120E] bg-[#17120E] p-4 sm:grid-cols-2 sm:p-5">
                <a
                  href={member.telHref}
                  aria-label={`Call ${member.name} at ${member.phone}`}
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 border-2 border-[#E9DFC8] bg-[#E9DFC8] px-4 py-3 text-base font-bold text-[#17120E] transition-colors hover:bg-[#C8932F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8932F]"
                >
                  <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>Call</span>
                </a>

                <a
                  href={member.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Message ${member.name} on WhatsApp (opens in new tab)`}
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 border-2 border-[#C8932F] bg-[#C8932F] px-4 py-3 text-base font-bold text-[#17120E] transition-colors hover:bg-[#E9DFC8] hover:border-[#E9DFC8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9DFC8]"
                >
                  <MessageCircle
                    className="h-5 w-5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>WhatsApp</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom strip: event email, venue map link, directions */}
        <div
          className="mt-8 grid grid-cols-1 divide-y-2 divide-[#17120E] border-2 border-[#17120E] bg-[#E9DFC8] lg:grid-cols-3 lg:divide-x-2 lg:divide-y-0"
          aria-label="Event email and venue details"
        >
          {/* Event email */}
          <div className="flex items-start gap-3 p-5">
            <Mail
              className="mt-0.5 h-5 w-5 shrink-0 text-[#A8201A]"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#17120E]">Event email</p>
              <p className="mt-1 inline-block border border-[#17120E] bg-[#C8932F] px-2 py-0.5 text-xs font-bold text-[#17120E]">
                [TO BE ADDED]
              </p>
            </div>
          </div>

          {/* Venue map link */}
          <div className="flex items-start gap-3 p-5">
            <MapPin
              className="mt-0.5 h-5 w-5 shrink-0 text-[#A8201A]"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#17120E]">Venue map</p>
              <p className="mt-1 text-sm font-medium text-[#17120E]">
                {eventConfig.venue.institution},{' '}
                {eventConfig.venue.campusLocation}
              </p>
              <a
                href={VENUE_MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-[#A8201A] underline decoration-2 underline-offset-2 hover:text-[#17120E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8201A]"
              >
                <span>Open campus map</span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Directions */}
          <div className="flex items-start gap-3 p-5">
            <Navigation
              className="mt-0.5 h-5 w-5 shrink-0 text-[#A8201A]"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#17120E]">Directions</p>
              <p className="mt-1 text-sm font-medium text-[#17120E]">
                Route to SVCE, Sriperumbudur
              </p>
              <a
                href={VENUE_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-[#A8201A] underline decoration-2 underline-offset-2 hover:text-[#17120E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8201A]"
              >
                <span>Get directions on Google Maps</span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
