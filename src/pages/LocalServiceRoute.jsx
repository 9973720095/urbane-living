// /<service>/<city>: e.g. /false-ceiling/noida, /modular-kitchen/gurgaon (services in data/localSeo.js)
import React from 'react';
import { useParams } from 'react-router-dom';
import LocalServicePage from './LocalServicePage';

export default function LocalServiceRoute({ onOpenForm }) {
  const { service } = useParams();
  return <LocalServicePage key={service} serviceSlug={service} onOpenForm={onOpenForm} />;
}
