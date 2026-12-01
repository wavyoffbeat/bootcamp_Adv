import { useEffect, useState } from 'react';

export type Route = 'home' | 'chat' | 'search';

const ROUTES: Record<string, Route> = {
  '': 'home',
  '/': 'home',
  '/chat': 'chat',
  '/search': 'search',
};

function parse(): Route {
  const path = window.location.hash.replace(/^#/, '');
  return ROUTES[path] ?? 'home';
}

export function href(route: Route) {
  return route === 'home' ? '#/' : `#/${route}`;
}

export function navigate(route: Route) {
  window.location.hash = href(route);
}

/** Minimal hash router — no dependency needed for three screens. */
export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(parse);
  useEffect(() => {
    const onChange = () => {
      setRoute(parse());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}
