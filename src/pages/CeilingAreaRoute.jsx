// /false-ceiling/gurgaon/<area>: false ceiling page for one Gurugram area (data/ceilingAreas.js)
import React from 'react';
import { useParams } from 'react-router-dom';
import CeilingLandingPage from './CeilingLandingPage';
import NotFoundPage from './NotFoundPage';
import { findCeilingArea } from '../data/ceilingAreas';

export default function CeilingAreaRoute({ onOpenForm }) {
  const { area } = useParams();
  const page = findCeilingArea(area);
  if (!page) return <NotFoundPage />;
  return <CeilingLandingPage key={page.slug} page={page} onOpenForm={onOpenForm} />;
}
