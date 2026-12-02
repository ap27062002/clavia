// The one reduced-motion test the chat box and the prompt window share, so the two boxes show the
// same nothing (LB-1759). True when the person has asked their system for less motion.
export const reducedMotion = () =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
