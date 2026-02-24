/** @type { import('@storybook/react').Preview } */
const preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    // Chromatic configuration
    chromatic: {
      // Delay capture to ensure page is fully loaded
      delay: 300,
      // Disable animations for consistent snapshots
      pauseAnimationAtEnd: true,
      // Viewport sizes to test
      viewports: [320, 768, 1024, 1920],
    },
  },
};

export default preview;
