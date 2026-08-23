"use client";

import { useEffect, useRef, useState } from "react";
import { content } from "@/data/content";
import { getLenis } from "@/components/lenis-singleton";
import LoadingScreen from "@/components/LoadingScreen";
import PinScreen from "@/components/PinScreen";
import IntroScreen from "@/components/IntroScreen";
import Hero from "@/components/Hero";
import LoveLetter from "@/components/LoveLetter";
import Gallery from "@/components/Gallery";
import Timeline from "@/components/Timeline";
import Wishes from "@/components/Wishes";
import Surprise from "@/components/Surprise";
import Closing from "@/components/Closing";
import MusicPlayer from "@/components/MusicPlayer";

const UNLOCK_STORAGE_KEY = "birthday-site-unlocked";

type Stage = "loading" | "locked" | "intro" | "main";

export default function Home() {
  const [stage, setStage] = useState<Stage>("loading");
  const nextAfterLoading = useRef<"locked" | "intro">("intro");

  useEffect(() => {
    if (!content.accessPin) {
      nextAfterLoading.current = "intro";
      return;
    }
    const alreadyUnlocked = window.localStorage.getItem(UNLOCK_STORAGE_KEY) === "true";
    nextAfterLoading.current = alreadyUnlocked ? "intro" : "locked";
  }, []);

  const handleLoadingDone = () => setStage(nextAfterLoading.current);

  const handleUnlock = () => {
    window.localStorage.setItem(UNLOCK_STORAGE_KEY, "true");
    setStage("intro");
  };

  const handleOpened = () => setStage("main");

  const handleReplay = () => {
    setStage("intro");
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  };

  return (
    <>
      {stage === "loading" ? <LoadingScreen onDone={handleLoadingDone} /> : null}

      {stage === "locked" ? (
        <PinScreen pin={content.accessPin} partnerName={content.partnerName} onUnlock={handleUnlock} />
      ) : null}

      {stage === "intro" ? (
        <IntroScreen partnerName={content.partnerName} onOpened={handleOpened} />
      ) : null}

      <main>
        <Hero
          partnerName={content.partnerName}
          age={content.age}
          birthdayDate={content.birthdayDate}
          photo={content.heroPhoto}
        />

        <LoveLetter
          partnerName={content.partnerName}
          senderName={content.senderName}
          paragraphs={content.loveLetterParagraphs}
        />

        <Gallery photos={content.galleryPhotos} />

        <Timeline events={content.timeline} relationshipStartDateISO={content.relationshipStartDateISO} />

        <Wishes intro={content.wishesIntro} partnerName={content.partnerName} wishes={content.wishes} />

        <Surprise
          hugMessage={content.hugMessage}
          secretButtonLabel={content.secretButtonLabel}
          secretMessage={content.secretMessage}
        />

        <Closing
          partnerName={content.partnerName}
          senderName={content.senderName}
          photo={content.closingPhoto}
          onReplay={handleReplay}
        />
      </main>

      <MusicPlayer songUrl={content.songUrl} songTitle={content.songTitle} />
    </>
  );
}
