import React from "react";
import Image from "next/image";
import Button from "./Button";

export default function ProductCard({
  title = "Wireless Headphones",
  description = "Noise cancelling, 30 hour battery life.",
  price = 129.99,
  rating = 4.5,
  image = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
  badge = "",
  inStock = true,
  onAddToCart,
}) {
  const full = Math.round(rating);
  return (
    <div className="w-72 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <div className="relative h-44 w-full bg-slate-100 dark:bg-slate-700">
        <Image src={image} alt={title} fill sizes="288px" className="object-cover" unoptimized />
        {badge ? (
          <span className="absolute left-3 top-3 rounded-full bg-indigo-600 px-2.5 py-0.5 text-xs font-semibold text-white">
            {badge}
          </span>
        ) : null}
      </div>
      <div className="flex flex-col gap-2 p-4">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{title}</h3>
        <p className="text-sm text-slate-600 dark:text-slate-300">{description}</p>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-slate-900 dark:text-slate-100">
            ${Number(price).toFixed(2)}
          </span>
          <span className="text-sm text-amber-500" aria-label={`Rated ${rating} out of 5`}>
            {"★".repeat(full)}
            {"☆".repeat(5 - full)}
          </span>
        </div>
        <Button
          label={inStock ? "Add to cart" : "Out of stock"}
          disabled={!inStock}
          fullWidth
          onClick={onAddToCart}
        />
      </div>
    </div>
  );
}
