import * as React from 'react';
import { App } from 'croptiptap';
import { Static } from '../preview-helpers';

// The whole landing page with the site's default tweaks (index.html's TWEAKS block).
export const Default = () => {
  (window as any).__TWEAKS = { language: 'en', accent: '#1fd1ff', aurora: true };
  return <Static><App /></Static>;
};

// French, aurora off.
export const French = () => {
  (window as any).__TWEAKS = { language: 'fr', accent: '#1fd1ff', aurora: false };
  return <Static><App /></Static>;
};
