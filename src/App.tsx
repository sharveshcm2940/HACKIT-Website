/**
- @license
- SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ContactSection } from './sections/ContactSection';
import { PosterDialogueSection } from './sections/PosterDialogueSection';
import { FAQSection } from './sections/FAQSection';
import { eventConfig } from './config/event.config';
import { cinemaSound } from './utils/sound';
import { OpeningSequence } from './components/OpeningSequence';
import { CinematicFxLayer } from './components/CinematicFxLayer';
import { FilmReelDivider } from './components/FilmReelDivider';
import { Navbar } from './components/Navbar';
import { HeroSection } from './sections/HeroSection';
import { ObjectivesSection } from './sections/ObjectivesSection';
import { StorySection } from './sections/StorySection';
import { StoryboardTimelineSection } from './sections/StoryboardTimelineSection';
import { OrganisersSection } from './sections/OrganisersSection';
import { VenueAndSponsorsSection } from './sections/VenueAndSponsorsSection';
import { RegistrationSection } from './sections/RegistrationSection';
import { FooterCredits } from './sections/FooterCredits';
import { PostCreditsSceneSection } from './sections/PostCreditsSceneSection';
import {
  ProblemStatementsArena,
  ProblemStatement,
} from './sections/ProblemStatementsArena';

export default function App() {
  const [showTrailerIntro, setShowTrailerIntro] = useState<boolean>(true);
  const [showPortalNotice, setShowPortalNotice] = useState<boolean>(false);
  const [selectedProblem, setSelectedProblem] =
    useState<ProblemStatement | null>(null);

  // Hero and Navbar buttons take users to the Problem Statements Arena.
  const handleHeroRegisterClick = () => {
    cinemaSound.playProjectorClick();

    document.getElementById('problem-statements')?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  // Continue only after the user selects a problem statement.
  const handleProblemContinue = () => {
    if (!selectedProblem) return;

    cinemaSound.playProjectorClick();

    document.getElementById('register')?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  // Existing registration portal behaviour is preserved.
  const handleRegisterAction = () => {
    cinemaSound.playProjectorClick();

    const url = eventConfig.registration.registrationUrl.trim();

    if (url) {
      window.location.href = url;
      return;
    }

    setShowPortalNotice(true);

    document.getElementById('register')?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  return (
    <div className="min-h-screen bg-[#050404] text-[#F6EFE3] relative">
      {showTrailerIntro && (
        <OpeningSequence onComplete={() => setShowTrailerIntro(false)} />
      )}

      <CinematicFxLayer />

      <Navbar />

      <main>
        <HeroSection onRegisterClick={handleHeroRegisterClick} />

        <ObjectivesSection />

        <FilmReelDivider reelLabel="REEL 01 · THE DIRECTOR'S MANIFESTO" />

        <StorySection />

        <ProblemStatementsArena
        selectedCode={selectedProblem?.code}
        onSelectProblem={setSelectedProblem}
        onContinue={handleProblemContinue}
        />

        <FilmReelDivider reelLabel="REEL 03 · THE SIX-ACT SHOOTING SCRIPT" />

        <StoryboardTimelineSection />

       
        <PosterDialogueSection />

        <VenueAndSponsorsSection />

        {selectedProblem && (
          <div className="bg-[#100B07] border-y border-[#E5A93C]/30 px-5 py-5 text-center">
            <p className="font-typewriter text-xs uppercase tracking-widest text-[#E5A93C]">
              Your selected challenge
            </p>
            <p className="font-cinema-serif text-lg mt-2">
              {selectedProblem.code} · {selectedProblem.title}
            </p>
          </div>
        )}

        <OrganisersSection />
        <FAQSection />

        <RegistrationSection
  onRegisterClick={handleRegisterAction}
  showPortalNotice={showPortalNotice}
  onDismissNotice={() => setShowPortalNotice(false)}
/>

<ContactSection />
      </main>

      <FooterCredits />

      <PostCreditsSceneSection />
    </div>
  );
}