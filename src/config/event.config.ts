/**
 * HACKIT 5.0 — Master Event Configuration
 *
 * Update this single file to configure external registration links,
 * confirmed sponsors, and official contact channels.
 * No fake or unconfirmed URLs are hardcoded.
 */

export interface OrganisingClub {
  id: string;
  shortName: string;
  fullName: string;
  roleTitle: string;
  logoPath: string;
  description: string;
}

export interface SponsorEntry {
  name: string;
  tier: string;
  logoUrl?: string;
  websiteUrl?: string;
}

export interface EventConfig {
  eventName: string;
  edition: string;
  eventType: string;
  themeTitle: string;
  datesDisplay: string;
  durationDisplay: string;
  venue: {
    institution: string;
    shortName: string;
    department: string;
    campusLocation: string;
    googleMapsQueryUrl: string;
  };
  registration: {
    /**
     * Leave empty ("") until the official external registration portal URL
     * (e.g., Unstop / Devfolio / Google Form) is published.
     * When set to a valid URL, all Register CTAs open the URL directly.
     */
    registrationUrl: string;
    statusLabel: string;
    helperNote: string;
  };
  teaserPath: string;
  organisingClubs: OrganisingClub[];
  /**
   * Confirmed HackIT 5.0 Sponsors.
   * Kept empty by default so unconfirmed or previous-edition sponsors are never fabricated.
   */
  sponsors: SponsorEntry[];
}

export const eventConfig: EventConfig = {
  eventName: 'HACKIT 5.0',
  edition: '5.0',
  eventType: '24-Hour National-Level Hackathon',
  themeTitle: 'Kollywood / Tamil Cinema Blockbuster Edition',
  datesDisplay: '24-Hour Non-Stop Marathon',
  durationDisplay: '24 Hours · Non-Stop',
  venue: {
    institution: 'Sri Venkateswara College of Engineering',
    shortName: 'SVCE',
    department: 'Department of Information Technology',
    campusLocation: 'Sriperumbudur, Tamil Nadu',
    googleMapsQueryUrl:
      'https://www.google.com/maps/search/?api=1&query=Sri+Venkateswara+College+of+Engineering+SVCE',
  },
  registration: {
    registrationUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfQH3XRCRPuUMylD-vZtZ_GxfKPaGB6MXlbpYkO1Yh6bRzIXQ/viewform?usp=publish-editor',
    statusLabel: 'Box Office & Registration Portal Configuration',
    helperNote:
      'Set eventConfig.registration.registrationUrl in src/config/event.config.ts to connect your official registration portal.',
  },
  teaserPath: '/assets/aistudio/HACKIT_5.0___Official_Teaser_489a4789.html',
  organisingClubs: [
    {
      id: 'ait',
      shortName: 'AIT',
      fullName: 'Association of Information Technologists (AIT)',
      roleTitle: 'Student Technical Association · Dept. of IT, SVCE',
      logoPath: '/assets/logos/ait.jpg',
      description:
        'A student-led technical association under the Department of Information Technology at Sri Venkateswara College of Engineering (SVCE), dedicated to cultivating technical excellence, innovation, leadership and collaborative learning.',
    },
    {
      id: 'csi',
      shortName: 'CSI SVCE',
      fullName: 'Computer Society of India – SVCE Branch (CSI)',
      roleTitle: 'Official Student Chapter · SVCE',
      logoPath: '/assets/logos/csi.jpg',
      description:
        'The Sri Venkateswara College of Engineering student branch of the Computer Society of India (Estd. 1965), fostering software engineering rigor, peer mentorship and national-level technical competition.',
    },
    {
      id: 'cyber-nova',
      shortName: 'Cyber Nova',
      fullName: 'Cyber Nova – SVCE',
      roleTitle: 'Organising Technical Club · Dept. of IT, SVCE',
      logoPath: '/assets/logos/cyber_nova.jpg',
      description:
        'Student technical community at SVCE driving modern technological exploration, hands-on systems building and rapid prototype development.',
    },
  ],
  sponsors: [],
};
