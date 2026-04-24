'use client';

import { useEffect } from 'react';

export default function BrowserExtensionFix() {
  useEffect(() => {
    const originalError = console.error;
    console.error = (...args) => {
      const msg = typeof args[0] === 'string' ? args[0] : '';
      if (
        msg.includes('cz-shortcut-listen') ||
        msg.includes('fdprocessedid') ||
        msg.includes('suppressHydrationWarning') ||
        msg.includes('Extra attributes from the server')
      ) {
        return;
      }
      originalError(...args);
    };

    const cleanupAttributes = () => {
      const attrs = ['cz-shortcut-listen', 'data-new-gr-c-s-check-loaded'];
      attrs.forEach(attr => {
        if (document.body.hasAttribute(attr)) {
          document.body.removeAttribute(attr);
        }
      });
    };

    cleanupAttributes();

    return () => {
      console.error = originalError;
    };
  }, []);

  return null;
}
