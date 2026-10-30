import type { Preview } from '@storybook/react'

// The real stylesheets, in the order main.tsx loads them. Without these every story renders
// unstyled and the point of the exercise — seeing the component as it actually looks — is
// lost. `theme.css` carries the tokens `clavia.css` reads.
import '../src/clavia/theme.css'
import '../src/clavia/clavia.css'

const preview: Preview = {
  parameters: {
    controls: { expanded: true },
    // Clavia is a hard-light app: the palette has no dark variant and `colorScheme="light"`
    // is load-bearing in the copilot, so a dark Storybook background would be a lie.
    backgrounds: { default: 'paper', values: [{ name: 'paper', value: '#FBFAF8' }] },
  },
  // Every story renders inside `.cv-app` — clavia.css scopes nearly everything to it, so a
  // component mounted outside it is unstyled no matter what is imported above.
  decorators: [
    (Story) => (
      <div className="cv-app" style={{ padding: 24 }}>
        <Story />
      </div>
    ),
  ],
}
export default preview
