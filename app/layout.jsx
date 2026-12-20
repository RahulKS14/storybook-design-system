import "./globals.css";

export const metadata = {
  title: "Design System",
  description: "Component library developed in isolation with Storybook",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
        {children}
      </body>
    </html>
  );
}
