/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from '@/src/components/layout/Navbar';
import { Footer } from '@/src/components/layout/Footer';
import { Home } from '@/src/pages/Home';
import { Services } from '@/src/pages/Services';
import { Portfolio } from '@/src/pages/Portfolio';
import { Contact } from '@/src/pages/Contact';
import { Partners } from '@/src/components/sections/Partners';
import { Ecosystem } from '@/src/components/sections/Ecosystem';
import { Pricing } from '@/src/components/sections/Pricing';
import { Podcast } from '@/src/components/sections/Podcast';

export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <section id="inicio">
          <Home />
        </section>
        <section id="partners">
          <Partners />
        </section>
        <section id="servicios">
          <Services />
        </section>
        <section id="ecosystem">
          <Ecosystem />
        </section>
        <section id="pricing">
          <Pricing />
        </section>
        <section id="casos">
          <Portfolio />
        </section>
        <section id="podcast">
          <Podcast />
        </section>
        <section id="contacto">
          <Contact />
        </section>
      </main>
      <Footer />
    </div>
  );
}

