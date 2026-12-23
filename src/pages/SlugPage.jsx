// One-level topic pages: /gypsum-false-ceiling, /3bhk-interior-design-gurgaon ...
// (data/ceilingPages.js + data/interiorPages.js). Any other one-level URL: 404 page.
import React from 'react';
import { useParams } from 'react-router-dom';
import CeilingLandingPage from './CeilingLandingPage';
import InteriorLandingPage from './InteriorLandingPage';
import NotFoundPage from './NotFoundPage';
import { ceilingPages } from '../data/ceilingPages';
import { interiorPages } from '../data/interiorPages';

export default function SlugPage({ onOpenForm }) {
  const { slug } = useParams();
  const ceiling = ceilingPages.find((p) => p.slug === slug);
  if (ceiling) return <CeilingLandingPage key={slug} page={ceiling} onOpenForm={onOpenForm} />;
  const interior = interiorPages.find((p) => p.slug === slug);
  if (interior) return <InteriorLandingPage key={slug} page={interior} onOpenForm={onOpenForm} />;
  return <NotFoundPage />;
}
