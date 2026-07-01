"use client";

import { useCallback, useRef, useState } from "react";
import EnvelopeScreen from "./EnvelopeScreen";
import MusicToggle from "./MusicToggle";
import Hero from "./Hero";
import Countdown from "./Countdown";
import InvitationMessage from "./InvitationMessage";
import ScheduleTimeline from "./ScheduleTimeline";
import LocationMap from "./LocationMap";
import DressCode from "./DressCode";
import GiftPreference from "./GiftPreference";
import RsvpForm from "./RsvpForm";
import Footer from "./Footer";

export default function InvitationApp({ data }) {
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);

  const handleOpen = useCallback(() => {
    setOpened(true);
    if (data.music?.src && data.music.autoPlayOnOpen && audioRef.current) {
      audioRef.current
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    }
  }, [data.music]);

  const toggleMusic = useCallback(() => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => setPlaying(true))
        .catch(() => {});
    }
  }, [playing]);

  return (
    <>
      {!opened && <EnvelopeScreen data={data} onOpen={handleOpen} />}

      {data.music?.src && <audio ref={audioRef} src={data.music.src} loop preload="none" />}

      {opened && (
        <main className="relative">
          <MusicToggle playing={playing} onToggle={toggleMusic} disabled={!data.music?.src} />
          <Hero data={data} />
          <Countdown targetDateISO={data.event.dateTimeISO} />
          <InvitationMessage data={data.invitationMessage} />
          <ScheduleTimeline items={data.schedule} />
          <LocationMap data={data.location} />
          <DressCode data={data.dressCode} />
          <GiftPreference data={data.gift} />
          <RsvpForm data={data.rsvp} />
          <Footer data={data.footer} />
        </main>
      )}
    </>
  );
}
