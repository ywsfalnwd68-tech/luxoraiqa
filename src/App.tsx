/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import AboutUs from "./components/AboutUs";
import Features from "./components/Features";
import ProductsGallery from "./components/ProductsGallery";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import SplashLoader from "./components/SplashLoader";
import ScrollToTop from "./components/ScrollToTop";

export default function App() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 selection:bg-amber-100 selection:text-amber-900 flex flex-col font-sans">
      {/* Premium Loader */}
      <SplashLoader />

      {/* Floating Scroll to Top button */}
      <ScrollToTop />

      {/* Header Sticky Navigation */}
      <Header />

      {/* Main Sections Wrapper */}
      <main className="flex-grow">
        {/* Hero Banner Section */}
        <Hero />

        {/* Brand/Company Pitch Section */}
        <AboutUs />

        {/* Key Luxury Features Showcase */}
        <Features />

        {/* Interactive Filterable Products Exhibition Grid */}
        <ProductsGallery />

        {/* Contact and Inquiry Booking Form Section */}
        <ContactSection />
      </main>

      {/* Brand Footer */}
      <Footer />
    </div>
  );
}

