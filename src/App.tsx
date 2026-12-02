/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { eventConfig } from './config/event.config';
import { cinemaSound } from './utils/sound';
import { OpeningSequence } from './components/OpeningSequence';
import { CinematicFxLayer } from './components/CinematicFxLayer';
import { FilmReelDivider } from './components/FilmReelDivider';
import { Navbar } from './components/Navbar';
import { HeroSection } from './sections/HeroSection';
import { StorySection } from './sections/StorySection';
import { CertificationAndClapboardSection } from './sections/CertificationAndClapboardSection';
import { PosterDialogueSection } from './sections/PosterDialogueSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { StoryboardTimelineSection } from './sections/StoryboardTimelineSection';
import { OrganisersSection } from './sections/OrganisersSection';
import { VenueAndSponsorsSection } from './sections/VenueAndSponsorsSection';
import { RegistrationSection } from './sections/RegistrationSection';
import { FooterCredits } from './sections/FooterCredits';
import { PostCreditsSceneSection } from './sections/PostCreditsSceneSection';

export default function App() {
  const [showTrailerIntro, setShowTrailerIntro] = useState<boolean>(true);
  const [showPortalNotice, setShowPortalNotice] = useState<boolean>(false);

  const handleRegisterAction = () => {
    cinemaSound.playProjectorClick();
    const url = eventConfig.registration.registrationUrl.trim();
    if (url) {
      window.location.href = url;
      return;
    }

    setShowPortalNotice(true);
    const regSection = document.getElementById('register');
    if (regSection) {
      regSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#050404] text-[#F6EFE3] relative">
      {/* Unskippable 30-Second Official Trailer as the Website Intro */}
      {showTrailerIntro && (
        <OpeningSequence onComplete={() => setShowTrailerIntro(false)} />
      )}

      {/* Lightweight 35mm Theatre Frame Vignette Layer */}
      <CinematicFxLayer />

      {/* Editorial Print & Cinema Masthead */}
      <Navbar onRegisterClick={handleRegisterAction} />

      {/* Main Feature Presentation */}
      <main>
        <HeroSection onRegisterClick={handleRegisterAction} />

        <FilmReelDivider reelLabel="REEL 01 · THE DIRECTOR'S MANIFESTO" />

        <StorySection />

        <CertificationAndClapboardSection />

        <FilmReelDivider reelLabel="REEL 02 · THE DIALOGUE REELS" />

        <PosterDialogueSection />

        <ExperienceSection />

        <FilmReelDivider reelLabel="REEL 03 · THE SIX-ACT SHOOTING SCRIPT" />

        <StoryboardTimelineSection />

        <OrganisersSection />

        <VenueAndSponsorsSection />

        <RegistrationSection
          onRegisterClick={handleRegisterAction}
          showPortalNotice={showPortalNotice}
          onDismissNotice={() => setShowPortalNotice(false)}
        />
      </main>

      {/* Theatrical End Credits Roll */}
      <FooterCredits onRegisterClick={handleRegisterAction} />

      {/* Authentic 35mm CinemaScope Post-Credits Epilogue & 2027 Title Card */}
      <PostCreditsSceneSection />
    </div>
  );
}
