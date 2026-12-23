import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { ConfigProvider } from 'antd';
import { loadImageOverrides } from './utils/siteImages';
import { loadPageSections } from './utils/pageSections';
import { startSwipeHints } from './utils/swipeHints';
import { startMailHelper } from './utils/mailHelper';
import reportWebVitals from './reportWebVitals';

// Poppins font + logo red for all antd components (buttons, menu, forms)
const theme = {
  token: {
    fontFamily: "'Poppins', 'Poppins Fallback', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    colorPrimary: '#E40B12',
    colorLink: '#4167B3',
    // plain links get a little darker on hover (not the pale default)
    colorLinkHover: '#2F4F8F',
    colorLinkActive: '#2F4F8F',
  },
};

// Pre-rendered pages (scripts/prerender.js) carry a saved copy of the page's structured data.
// The app adds the live version itself, so the saved copy is removed first (no duplicates).
document.querySelectorAll('script[data-prerendered]').forEach((s) => s.remove());

// Admin photo changes + admin page sections are loaded first, then the app
// (its page data picks the photos when it loads)
Promise.all([loadImageOverrides(), loadPageSections()]).then(async () => {
  const { default: App, preloadPage } = require('./App'); // eslint-disable-line global-require
  // the open page's own JavaScript file must be ready before React attaches to the saved HTML
  await preloadPage(window.location.pathname);
  // DOM helpers start only after React has attached to the page: run earlier, they change the
  // pre-rendered HTML while React is still checking it, and React then rebuilds the whole page.
  const Boot = () => {
    React.useEffect(() => {
      startSwipeHints(); // fade + small peek on sideways lists, so visitors know there is more
      startMailHelper(); // email links: copy the address + Gmail / Outlook buttons when no mail app opens
    }, []);
    return <App />;
  };
  const container = document.getElementById('root');
  const tree = (
    <React.StrictMode>
      <ConfigProvider theme={theme}>
        <Boot />
      </ConfigProvider>
    </React.StrictMode>
  );
  // Pre-rendered page (scripts/prerender.js): keep the HTML that is already on screen and only
  // attach the app to it (hydrate). Rebuilding it made the page wait for the JavaScript before it
  // counted as loaded (slow LCP). The empty app shell (200.html, admin, local dev) renders normally.
  const prerendered = document.documentElement.hasAttribute('data-prerendered-page') && container.firstElementChild;
  if (prerendered) {
    ReactDOM.hydrateRoot(container, tree, {
      onRecoverableError: (err, info) => {
        if (window.__hydrationErrors) window.__hydrationErrors.push(`${String(err && err.message).slice(0, 120)} ${String((info && info.componentStack) || '').slice(0, 400)}`);
      },
    });
  } else {
    ReactDOM.createRoot(container).render(tree);
  }
});

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();