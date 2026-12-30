import { useEffect, useState } from 'react';
import site from '@content/site.json';
import team from '@content/team.json';
import programmes from '@content/programmes.json';
import gallery from '@content/gallery.json';

export const bundledContent = { site, team, programmes, gallery };

/**
 * Loads content from the Express API so JSON edits take effect without a rebuild.
 * Falls back to the bundled JSON when served as a static site.
 */
export function useContent(name) {
  const [content, setContent] = useState(bundledContent[name]);

  useEffect(() => {
    let active = true;
    fetch(`/api/content/${name}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data) setContent(data);
      })
      .catch(() => {
        // Static hosting fallback: keep bundled JSON.
      });
    return () => {
      active = false;
    };
  }, [name]);

  return content;
}
