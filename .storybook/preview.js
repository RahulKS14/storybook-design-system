import "../app/globals.css";
import { withThemeByClassName } from "@storybook/addon-themes";

export const decorators = [
  withThemeByClassName({
    themes: { light: "light", dark: "dark" },
    defaultTheme: "light",
  }),
];

export const parameters = {
  controls: {
    matchers: { color: /(background|color)$/i, date: /Date$/i },
  },
  backgrounds: { disabled: true },
};