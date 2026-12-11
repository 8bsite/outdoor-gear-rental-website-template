import A from '@/components/sections/A';
import Navigation from '@/components/sections/Navigation';
import Opening from '@/components/sections/Opening';
import Kit from '@/components/sections/Kit';
import Packs from '@/components/sections/Packs';
import How from '@/components/sections/How';
import Fitting from '@/components/sections/Fitting';
import Care from '@/components/sections/Care';
import Routes from '@/components/sections/Routes';
import Trips from '@/components/sections/Trips';
import Faq from '@/components/sections/Faq';
import Visit from '@/components/sections/Visit';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <A />
      <Navigation />
      <main id="main">
        <Opening />
        <Kit />
        <Packs />
        <How />
        <Fitting />
        <Care />
        <Routes />
        <Trips />
        <Faq />
        <Visit />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
