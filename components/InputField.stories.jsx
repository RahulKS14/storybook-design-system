import { fn } from "storybook/test";
import InputField from "./InputField";

export default {
  title: "Components/InputField",
  component: InputField,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  args: { label: "Email", placeholder: "you@example.com", onChange: fn() },
  argTypes: {
    type: { control: "select", options: ["text", "email", "password", "number"] },
    disabled: { control: "boolean" },
    label: { control: "text" },
    placeholder: { control: "text" },
    helperText: { control: "text" },
    error: { control: "text" },
  },
};

export const Default = {};
export const WithHelperText = { args: { helperText: "We will never share your email." } };
export const Password = { args: { label: "Password", type: "password", placeholder: "••••••••" } };
export const WithError = { args: { error: "Please enter a valid email address." } };
export const Disabled = { args: { disabled: true, value: "locked@example.com" } };
