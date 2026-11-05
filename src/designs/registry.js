import { lazy } from 'react';

// metadata.eventType → design. Each design is code-split.
export const designRegistry = {
  wedding: lazy(() => import('./wedding/index.jsx')),
  xv_birth: lazy(() => import('./xv/index.jsx')),
};
