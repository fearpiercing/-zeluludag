/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustMetrics } from './components/TrustMetrics';
import { Services } from './components/Services';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Team } from './components/Team';
import { Transformations } from './components/Transformations';
import { Reviews } from './components/Reviews';
import { Technology } from './components/Technology';
import { FAQ } from './components/FAQ';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-surface-50">
      <Navbar />
      <main>
        <Hero />
        <TrustMetrics />
        <Services />
        <WhyChooseUs />
        <Team />
        <Transformations />
        <Reviews />
        <Technology />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
