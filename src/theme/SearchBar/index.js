import React, { useEffect, useRef } from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { useHistory } from '@docusaurus/router';

export default function SearchBar() {
  const containerRef = useRef(null);
  const history = useHistory();
  const cssUrl = useBaseUrl('/pagefind/pagefind-ui.css');
  const jsUrl = useBaseUrl('/pagefind/pagefind-ui.js');
  const searchPageUrl = useBaseUrl('/search');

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
      new window.PagefindUI({
        element: containerRef.current,
        showSubResults: true,
        showImages: false,
        translations: {
          placeholder: 'Пошук...',
          clear_search: 'Очистити',
          load_more: 'Усі результати',
          zero_results: 'Нічого не знайдено за «[SEARCH_TERM]»',
          one_result: '1 результат для «[SEARCH_TERM]»',
          many_results: '[COUNT] результатів для «[SEARCH_TERM]»',
        },
      });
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

    const root = containerRef.current;

    const handleContainerClick = (e) => {
      if (!root) return;

      // Кнопка «Усі результати» веде на окрему сторінку з параметром ?q=
      const loadMoreBtn = e.target.closest('.pagefind-ui__button');
      if (loadMoreBtn) {
        e.preventDefault();
        e.stopPropagation();
        const input = root.querySelector('.pagefind-ui__search-input');
        const query = input?.value?.trim() || '';
        const drawer = root.querySelector('.pagefind-ui__drawer');
        if (drawer) drawer.style.display = 'none';
        const target = query
          ? `${searchPageUrl}?q=${encodeURIComponent(query)}`
          : searchPageUrl;
        history.push(target);
        return;
      }

      if (e.target.closest('.pagefind-ui__search-clear')) {
        return;
      }

      const card = e.target.closest('.pagefind-ui__result');
      if (!card || !root.contains(card)) return;

      const link = card.querySelector('.pagefind-ui__result-link');
      if (!link) return;

      const drawer = root.querySelector('.pagefind-ui__drawer');
      if (drawer) drawer.style.display = 'none';

      if (e.target !== link && !link.contains(e.target)) {
        e.preventDefault();
        link.click();
      }
    };

    const handleInput = (e) => {
      if (!root || !e.target.closest('.pagefind-ui__search-input')) return;
      const drawer = root.querySelector('.pagefind-ui__drawer');
      if (drawer) drawer.style.display = '';
    };

    const handleOutsideClick = (e) => {
      if (!root || root.contains(e.target)) return;
      const drawer = root.querySelector('.pagefind-ui__drawer');
      if (drawer) drawer.style.display = 'none';
    };

    root?.addEventListener('click', handleContainerClick);
    root?.addEventListener('input', handleInput);
    document.addEventListener('click', handleOutsideClick);

    return () => {
      cancelled = true;
      root?.removeEventListener('click', handleContainerClick);
      root?.removeEventListener('input', handleInput);
      document.removeEventListener('click', handleOutsideClick);
    };
  }, [cssUrl, jsUrl, history, searchPageUrl]);

  return (
    <div className="navbar-pagefind-wrapper">
      <div ref={containerRef} />
    </div>
  );
}