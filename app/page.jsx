export default function Home() {
  return (
    <main className="mx-auto max-w-xl p-10">
      <h1 className="text-2xl font-bold">Design System</h1>
      <p className="mt-3 text-slate-600 dark:text-slate-300">
        Components are built in isolation. Run <code>npm run storybook</code> to
        explore Button, InputField and ProductCard.
      </p>
    </main>
  );
}
