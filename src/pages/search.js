import React, { useEffect, useRef } from 'react';
import Layout from '@theme/Layout';
import useBaseUrl from '@docusaurus/useBaseUrl';

export default function SearchPage() {
  const containerRef = useRef(null);
  const cssUrl = useBaseUrl('/pagefind/pagefind-ui.css');
  const jsUrl = useBaseUrl('/pagefind/pagefind-ui.js');

  useEffect(() => {
    let cancelled = false;

    if (!document.querySelector('link[data-pagefind-ui="true"]')) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = cssUrl;
      link.dataset.pagefindUi = 'true';
      document.head.appendChild(link);
    }

    const initUi = () => {
      if (cancelled || !containerRef.current || !window.PagefindUI) return;
      containerRef.current.innerHTML = '';
      const ui = new window.PagefindUI({
        element: containerRef.current,
        showSubResults: true,
        showImages: false,
        translations: {
          placeholder: 'Пошук по всіх розділах...',
          clear_search: 'Очистити',
          load_more: 'Показати ще',
          zero_results: 'Нічого не знайдено за «[SEARCH_TERM]»',
          one_result: '1 результат для «[SEARCH_TERM]»',
          many_results: '[COUNT] результатів для «[SEARCH_TERM]»',
        },
      });

      const params = new URLSearchParams(window.location.search);
      const q = params.get('q');
      if (q) {
        ui.triggerSearch(q);
      }
    };

    if (window.PagefindUI) {
      initUi();
    } else {
      const script = document.createElement('script');
      script.src = jsUrl;
      script.async = true;
      script.onload = initUi;
      document.body.appendChild(script);
    }

    return () => {
      cancelled = true;
    };
  }, [cssUrl, jsUrl]);

  return (
    <Layout title="Результати пошуку" description="Усі результати пошуку по порталу">
      <main className="container margin-vert--lg">
        <h1>Результати пошуку</h1>
        <div ref={containerRef} />
      </main>
    </Layout>
  );
}