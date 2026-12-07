// False ceiling landing pages: /gypsum-false-ceiling, /pop-false-ceiling, /pvc-false-ceiling,
// /wooden-false-ceiling, /false-ceiling-price, /false-ceiling-contractor-gurgaon.
// Content: data/ceilingPages.js. Hero with the lead form, the cost calculator (material pre-picked),
// photos (Admin -> False Ceiling Types), FAQ with schema, and links to the other ceiling and Gurugram pages.
import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircleFilled, CloseCircleFilled, HomeOutlined, PlusOutlined, ArrowRightOutlined, EnvironmentOutlined } from '@ant-design/icons';
import Hero from '../components/Hero';
import CostEstimator from '../components/FalseCeiling/CostEstimator';
import useSeo from '../hooks/useSeo';
import { brand, contact, siteUrl } from '../data/siteData';
import { ceilingPages, ceilingFacts, ceilingLinkLabel } from '../data/ceilingPages';

const tag = 'mb-3 inline-block rounded-full bg-brand-red/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-brand-red-dark';
const h2 = 'm-0 text-[24px] font-semibold leading-tight text-brand-navy sm:text-[32px]';
const btnRed = 'inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full border-0 bg-brand-red px-7 text-[15px] font-semibold text-white no-underline shadow-cta transition hover:bg-brand-red-dark';

export default function CeilingLandingPage({ page, onOpenForm }) {
  const [open, setOpen] = useState(0);
  const path = page.path || `/${page.slug}`;
  const crumbs = page.crumbs || [['False Ceiling', '/false-ceiling']];
  const photos = page.gallery.items;
  const openForm = () => typeof onOpenForm === 'function' && onOpenForm();
  const others = ceilingPages.filter((p) => p.slug !== page.slug);
  const h1Text = `${page.hero.title} ${page.hero.highlight}`;

  const schema = useMemo(() => [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: h1Text,
      serviceType: 'False Ceiling Installation',
      url: `${siteUrl}${path}`,
      description: page.seo.description,
      areaServed: page.areaName
        ? { '@type': 'Place', name: `${page.areaName}, Gurugram`, containedInPlace: { '@type': 'City', name: 'Gurugram' } }
        : ['Gurugram', 'Delhi', 'Noida', 'Greater Noida', 'Ghaziabad', 'Faridabad'],
      provider: {
        '@type': 'HomeAndConstructionBusiness',
        name: brand.name,
        url: `${siteUrl}/`,
        logo: brand.logo,
        telephone: contact.phoneDisplay,
        address: { '@type': 'PostalAddress', streetAddress: contact.address, addressCountry: 'IN' },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
        ...crumbs.map(([name, to], i) => ({ '@type': 'ListItem', position: i + 2, name, item: `${siteUrl}${to}` })),
        { '@type': 'ListItem', position: crumbs.length + 2, name: h1Text, item: `${siteUrl}${path}` },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: page.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ], [page, path, h1Text, crumbs]);

  useSeo({ title: page.seo.title, description: page.seo.description, path, image: page.hero.image, schema });

  const estimator = <CostEstimator onOpenForm={onOpenForm} initialMaterial={page.material || undefined} showPhotos={false} />;

  return (
    <div className="bg-white">
      {/* 1. Hero + lead form */}
      <Hero
        title={page.hero.title}
        highlight={page.hero.highlight}
        subTitle={page.hero.subTitle}
        media={page.hero.image}
        mediaAlt={page.hero.imageAlt}
        mediaPosition="center top"
        formTitle={page.hero.formTitle}
        formSubtitle="Share your details, our ceiling expert will call you back."
        formBadge="Free Site Visit & 3D Design"
        formName={`${page.menu} ceiling page form`}
      />

      {/* breadcrumb + quick facts */}
      <div className="border-0 border-b border-solid border-gray-100 px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label="Breadcrumb" className="text-xs text-gray-500 sm:text-sm">
            <Link to="/" className="text-gray-500 no-underline hover:text-brand-red"><HomeOutlined /> Home</Link>
            <span className="mx-2">/</span>
            {crumbs.map(([name, to]) => (
              <React.Fragment key={to}>
                <Link to={to} className="text-gray-500 no-underline hover:text-brand-red">{name}</Link>
                <span className="mx-2">/</span>
              </React.Fragment>
            ))}
            <span className="text-brand-navy">{page.menu}</span>
          </nav>
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            {ceilingFacts.map((f) => (
              <li key={f} className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 text-[12px] font-medium text-brand-navy">
                <CheckCircleFilled className="text-emerald-500" /> {f}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {page.estimatorFirst && estimator}

      {/* 2. Intro */}
      <section className="px-4 py-12 sm:px-6 lg:py-16">
        <div className="mx-auto max-w-[860px] text-center">
          <span className={tag}>{page.intro.tag}</span>
          <h2 className={h2}>{page.intro.title}</h2>
          {page.intro.paragraphs.map((p) => (
            <p key={p} className="m-0 mt-4 text-[15px] leading-relaxed text-gray-600 sm:text-base">{p}</p>
          ))}
        </div>
      </section>

      {/* 3. Benefits */}
      <section className="bg-brand-soft px-4 py-12 sm:px-6 lg:py-16">
        <div className="mx-auto max-w-[1200px]">
          <h2 className={`${h2} text-center`}>{page.benefits.title}</h2>
          <ul className="m-0 mt-8 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {page.benefits.items.map(([t, d]) => (
              <li key={t} className="rounded-2xl border border-solid border-gray-100 bg-white p-5 shadow-card">
                <h3 className="m-0 flex items-center gap-2 text-[16px] font-semibold text-brand-navy">
                  <CheckCircleFilled className="text-brand-red" /> {t}
                </h3>
                <p className="m-0 mt-2 text-[14px] leading-relaxed text-gray-600">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Where to use */}
      <section className="px-4 py-12 sm:px-6 lg:py-16">
        <div className="mx-auto max-w-[1200px]">
          <h2 className={`${h2} text-center`}>{page.uses.title}</h2>
          <ul className="m-0 mt-8 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {page.uses.items.map(([t, d, to]) => (
              <li key={t} className="flex flex-col rounded-2xl bg-brand-navy p-5 text-white">
                <h3 className="m-0 text-[17px] font-semibold text-white">{t}</h3>
                <p className="m-0 mt-2 flex-1 text-[14px] leading-relaxed text-white/80">{d}</p>
                {to && (
                  <Link to={to} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-gold no-underline hover:text-white">
                    {t} false ceiling <ArrowRightOutlined />
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Photos */}
      {photos.length > 0 && (
        <section className="bg-brand-soft px-4 py-12 sm:px-6 lg:py-16">
          <div className="mx-auto max-w-[1200px]">
            <h2 className={`${h2} text-center`}>{page.gallery.title}</h2>
            <ul className="m-0 mt-8 grid list-none grid-cols-2 gap-3 p-0 sm:gap-4 lg:grid-cols-3">
              {photos.map((ph, i) => (
                <li key={ph.id} className={`overflow-hidden rounded-2xl bg-white shadow-card ${photos.length % 2 === 1 && i === photos.length - 1 ? 'col-span-2 lg:col-span-1' : ''}`}>
                  <img src={ph.thumb} alt={ph.alt} loading="lazy" decoding="async" className="block aspect-[4/3] w-full object-cover" />
                  {ph.title && <p className="m-0 px-3 py-2.5 text-[13px] font-medium text-brand-navy sm:text-sm">{ph.title}</p>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* 6. Good to know */}
      <section className="px-4 py-12 sm:px-6 lg:py-16">
        <div className="mx-auto max-w-[1000px]">
          <h2 className={`${h2} text-center`}>{page.goodToKnow.title}</h2>
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-solid border-emerald-100 bg-emerald-50/50 p-5">
              <h3 className="m-0 text-[16px] font-semibold text-brand-navy">{page.goodToKnow.prosTitle || 'Good points'}</h3>
              <ul className="m-0 mt-3 flex list-none flex-col gap-2 p-0">
                {page.goodToKnow.pros.map((t) => (
                  <li key={t} className="flex items-start gap-2 text-[14px] text-gray-700"><CheckCircleFilled className="mt-1 text-emerald-500" /> {t}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-solid border-red-100 bg-red-50/40 p-5">
              <h3 className="m-0 text-[16px] font-semibold text-brand-navy">{page.goodToKnow.consTitle || 'Keep in mind'}</h3>
              <ul className="m-0 mt-3 flex list-none flex-col gap-2 p-0">
                {page.goodToKnow.cons.map((t) => (
                  <li key={t} className="flex items-start gap-2 text-[14px] text-gray-700"><CloseCircleFilled className="mt-1 text-brand-red" /> {t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {!page.estimatorFirst && estimator}

      {/* 7. Gurugram areas (contractor page) */}
      {page.areas && (
        <section className="bg-brand-soft px-4 py-12 sm:px-6 lg:py-16">
          <div className="mx-auto max-w-[1200px] text-center">
            <h2 className={h2}>{page.areas.title}</h2>
            <ul className="m-0 mt-6 flex list-none flex-wrap justify-center gap-2 p-0">
              {page.areas.items.map(([name, to]) => (
                <li key={to}>
                  <Link to={to} className="inline-flex items-center gap-1.5 rounded-full border border-solid border-gray-200 bg-white px-4 py-2 text-sm font-medium text-brand-navy no-underline transition hover:border-brand-red hover:text-brand-red">
                    <EnvironmentOutlined /> {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* 8. FAQ */}
      <section className="px-4 py-12 sm:px-6 lg:py-16">
        <div className="mx-auto max-w-[860px]">
          <h2 className={`${h2} text-center`}>Frequently asked questions</h2>
          <div className="mt-8 flex flex-col gap-3">
            {page.faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q} className="rounded-2xl border border-solid border-gray-100 bg-white shadow-card">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 border-0 bg-transparent px-5 py-4 text-left"
                  >
                    <h3 className="m-0 text-[15px] font-semibold text-brand-navy sm:text-base">{f.q}</h3>
                    <PlusOutlined className={`shrink-0 text-brand-red transition ${isOpen ? 'rotate-45' : ''}`} />
                  </button>
                  {/* answer stays in the page for Google, hidden until opened */}
                  <div className={isOpen ? 'block' : 'hidden'}>
                    <p className="m-0 px-5 pb-5 text-[14px] leading-relaxed text-gray-600 sm:text-[15px]">{f.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. More false ceiling pages + Gurugram */}
      <section className="bg-brand-soft px-4 py-12 sm:px-6 lg:py-16">
        <div className="mx-auto max-w-[1200px]">
          <h2 className={`${h2} text-center`}>More on false ceilings</h2>
          <ul className="m-0 mt-6 flex list-none flex-wrap justify-center gap-2 p-0">
            {[...others.map((p) => ({ to: `/${p.slug}`, label: ceilingLinkLabel(p) })),
              { to: '/false-ceiling/gurgaon', label: 'False Ceiling in Gurugram (Gurgaon)' },
              { to: '/false-ceiling', label: 'All false ceiling designs' },
              { to: '/blog/pop-vs-gypsum-false-ceiling', label: 'POP vs gypsum: which is better?' },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="inline-flex items-center gap-1.5 rounded-full border border-solid border-gray-200 bg-white px-4 py-2 text-sm font-medium text-brand-navy no-underline transition hover:border-brand-red hover:text-brand-red">
                  {l.label} <ArrowRightOutlined className="text-[11px]" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 10. CTA */}
      <section className="bg-brand-navy px-4 py-12 text-center text-white sm:px-6 lg:py-16">
        <div className="mx-auto max-w-[760px]">
          <h2 className="m-0 text-[24px] font-semibold leading-tight text-white sm:text-[32px]">See your ceiling in 3D before work starts</h2>
          <p className="m-0 mt-3 text-[15px] text-white/80 sm:text-base">Free site visit, measurement and 3D design. An itemised quote, locked when you book.</p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <button type="button" onClick={openForm} className={btnRed}>Book a Free Site Visit <ArrowRightOutlined /></button>
            <a href={contact.phoneHref} className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-solid border-white/40 px-7 text-[15px] font-semibold text-white no-underline transition hover:bg-white/10">
              Call {contact.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
