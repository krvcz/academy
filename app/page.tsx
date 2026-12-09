import { About } from "./components/About";
import { ActionBar } from "./components/ActionBar";
import { Audience } from "./components/Audience";
import { Benefits } from "./components/Benefits";
import { EntryMotion } from "./components/EntryMotion";
import { Faq } from "./components/Faq";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Nav } from "./components/Nav";
import { Packages } from "./components/Packages";
import { Payment } from "./components/Payment";
import { Program } from "./components/Program";
import { Speakers } from "./components/Speakers";

export default function Page() {
  return (
    <>
      <EntryMotion />
      <Nav />
      <main id="top">
        <Hero />
        <About />
        <Audience />
        <Benefits />
        <Program />
        <Speakers />
        <Packages />
        <Payment />
        <Faq />
      </main>
      <Footer />
      <ActionBar />
    </>
  );
}
