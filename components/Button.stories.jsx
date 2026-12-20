import { fn } from "storybook/test";
import Button from "./Button";

export default {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  args: { label: "Button", onClick: fn() },
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "outline", "danger"],
    },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    disabled: { control: "boolean" },
    fullWidth: { control: "boolean" },
    label: { control: "text" },
  },
};

export const Primary = { args: { variant: "primary", label: "Primary" } };
export const Secondary = { args: { variant: "secondary", label: "Secondary" } };
export const Outline = { args: { variant: "outline", label: "Outline" } };
export const Danger = { args: { variant: "danger", label: "Delete" } };
export const Disabled = { args: { variant: "primary", label: "Disabled", disabled: true } };
export const Large = { args: { size: "lg", label: "Large button" } };
