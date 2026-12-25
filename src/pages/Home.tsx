import { Day } from "../sections/Day";
import { Features } from "../sections/Features";
import { FirstTracks } from "../sections/FirstTracks";
import { GuestStories } from "../sections/GuestStories";
import { Guides } from "../sections/Guides";
import { Hero } from "../sections/Hero";
import { Intro } from "../sections/Intro";
import { Pricing } from "../sections/Pricing";
import { Questions } from "../sections/Questions";
import { RoomsRail } from "../sections/RoomsRail";
import { Steps } from "../sections/Steps";

export const Home = () => (
  <>
    <Hero />
    <Intro />
    <RoomsRail />
    <Day />
    <Features />
    <Guides />
    <Steps />
    <Pricing />
    <GuestStories />
    <Questions />
    <FirstTracks section="11" />
  </>
);
