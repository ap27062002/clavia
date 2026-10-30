import type { StorybookConfig } from '@storybook/react-vite'

/**
 * Storybook for the Clavia components.
 *
 * It reuses the app's own `vite.config.ts` through the react-vite framework, so the `@/`
 * alias and the engine's `base` handling resolve exactly as they do in the real build — a
 * component that renders here is rendering against the same module graph, not a parallel one.
 */
const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(ts|tsx)'],
  addons: [],
  framework: { name: '@storybook/react-vite', options: {} },
  // the engine injects these at build time; Storybook has no engine, and a component that
  // reads them should see the same shape rather than `undefined`
  env: (existing) => ({ ...existing, VITE_APPLICATION_ID: 'app-7d0745e1e831' }),
}
export default config
