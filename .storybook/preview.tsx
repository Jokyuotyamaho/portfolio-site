import type { Preview } from "@storybook/react-vite";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { MINIMAL_VIEWPORTS } from "storybook/viewport";
import "../src/styles/globals.css";

type RouterParameters = { initialEntries?: string[]; path?: string };

const preview: Preview = {
  decorators: [
    (Story, context) => {
      // App already owns a BrowserRouter; all other components use an isolated router.
      if (context.parameters.router === false) return <Story />;
      const router = (context.parameters.router ?? {}) as RouterParameters;
      return (
        <MemoryRouter
          key={context.id}
          initialEntries={router.initialEntries ?? ["/"]}
        >
          {router.path ? (
            <Routes>
              <Route path={router.path} element={<Story />} />
            </Routes>
          ) : (
            <Story />
          )}
        </MemoryRouter>
      );
    },
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    viewport: { options: MINIMAL_VIEWPORTS },
    a11y: {
      // Report accessibility issues without failing component rendering tests.
      test: "todo",
    },
  },
};

export default preview;
