// Home page (/): its sections load from this file only when the home page is opened.
import React from 'react';
import BeforeAfter from '../components/BeforeAfter';
import BlendSection from '../components/BlendSection';
import BrandStory from '../components/BrandStory';
import ClientStories from '../components/ClientStories';
import CustomSections from '../components/CustomSections';
import FactorySection from '../components/FactorySection';
import FaqSection from '../components/FaqSection';
import GallerySection from '../components/GallerySection';
import GoogleReviews from '../components/GoogleReviews';
import Hero from '../components/Hero';
import MarketOfferings from '../components/MarketOfferings';
import PromiseStrip from '../components/PromiseStrip';
import RoomExplorer from '../components/RoomExplorer';
import SolutionsGrid from '../components/SolutionsGrid';
import StyleQuiz from '../components/StyleQuiz';
import VastuBanner from '../components/VastuBanner';
import WorkInProgress from '../components/WorkInProgress';

export default function HomePage({ onOpenForm }) {
  return (
    <>
      <Hero onOpenForm={onOpenForm} />
      {/* everything below the hero: calmer, smaller text on phones (index.css -> .home-blend) */}
      <div className="home-blend">
      <PromiseStrip />
      <CustomSections page="home" at="after-hero" />

      <BrandStory onOpenForm={onOpenForm} />
      <CustomSections page="home" at="after-brand-story" />

      <GallerySection />
      <CustomSections page="home" at="after-gallery" />
      <BeforeAfter />
      <CustomSections page="home" at="after-before-after" />
      <WorkInProgress />
      <FactorySection />
      <CustomSections page="home" at="after-work-in-progress" />
      <RoomExplorer onOpenForm={onOpenForm} />
      <CustomSections page="home" at="after-room-explorer" />
      <VastuBanner />
      <StyleQuiz onOpenForm={onOpenForm} />
      <CustomSections page="home" at="after-style-quiz" />
      <MarketOfferings onOpenForm={onOpenForm} />

      <BlendSection onOpenForm={onOpenForm} />
      {/* <ProcessSection /> */}
      {/* <PageBanner /> */}
      <ClientStories onOpenForm={onOpenForm} />
      <CustomSections page="home" at="after-client-stories" />
      <GoogleReviews onOpenForm={onOpenForm} />
      <CustomSections page="home" at="after-google-reviews" />
      <SolutionsGrid onOpenForm={onOpenForm} />
      <CustomSections page="home" at="before-faq" />
      <FaqSection />
      <CustomSections page="home" at="end" />
      </div>
    </>
  );
}
