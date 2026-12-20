import { fn } from "storybook/test";
import ProductCard from "./ProductCard";

export default {
  title: "Components/ProductCard",
  component: ProductCard,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  args: { onAddToCart: fn() },
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
    price: { control: { type: "number", min: 0, step: 0.5 } },
    rating: { control: { type: "range", min: 0, max: 5, step: 1 } },
    badge: { control: "text" },
    inStock: { control: "boolean" },
    image: { control: "text" },
  },
};

export const Default = {};
export const OnSale = { args: { badge: "Sale", price: 89.99 } };
export const OutOfStock = { args: { inStock: false, badge: "Sold out" } };
export const Watch = {
  args: {
    title: "Smart Watch",
    description: "Track fitness, sleep and notifications.",
    price: 199,
    rating: 4,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
    badge: "New",
  },
};
