import React, { useEffect, useState } from 'react';

/*
  A page loaded from its own JavaScript file (code splitting), so visitors download only the
  pages they open, not the whole website.
  - Page.preload() loads the file. src/index.js calls it for the page in the address bar BEFORE the
    app starts, so the pre-rendered HTML can be kept as it is (hydration needs the page ready).
  - No <Suspense> on purpose: pre-rendered HTML has no Suspense markers and React would rebuild it.
  - Opening another page: a blank area for the moment the file loads.
*/
export default function splitPage(load) {
  let Loaded = null;
  let promise = null;
  const preload = () => {
    if (!promise) {
      promise = load()
        .then((m) => {
          Loaded = m.default;
          return Loaded;
        })
        .catch((err) => {
          promise = null; // try again next time (e.g. the network was down)
          throw err;
        });
    }
    return promise;
  };

  const Page = (props) => {
    const [, setReady] = useState(0);
    const [failed, setFailed] = useState(false);
    useEffect(() => {
      if (Loaded) return undefined;
      let alive = true;
      preload()
        .then(() => alive && setReady(1))
        .catch(() => alive && setFailed(true));
      return () => { alive = false; };
    }, []);
    if (Loaded) return <Loaded {...props} />;
    if (failed) {
      return (
        <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, textAlign: 'center' }}>
          <p>
            This page could not load. Please check your internet and{' '}
            <button type="button" onClick={() => window.location.reload()} style={{ color: '#E40B12', background: 'none', border: 0, cursor: 'pointer', textDecoration: 'underline', padding: 0 }}>
              try again
            </button>
            .
          </p>
        </div>
      );
    }
    return <div style={{ minHeight: '100vh' }} aria-busy="true" />;
  };
  Page.preload = preload;
  return Page;
}
