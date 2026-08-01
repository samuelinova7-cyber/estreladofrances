/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import Carousel from './components/Carousel';
import Guide from './components/Guide';
import Rooms from './components/Rooms';
import About from './components/About';
import Reviews from './components/Reviews';
import Social from './components/Social';
import FAQ from './components/FAQ';
import Legacy from './components/Legacy';
import Location from './components/Location';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  return (
    <div className="font-body text-viking-dark">
      <Header />
      <Hero />
      <Carousel />
      <Guide />
      <Rooms />
      <About />
      <Reviews />
      <Social />
      <FAQ />
      <Legacy />
      <Location />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
