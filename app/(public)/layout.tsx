export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Route group layout — keeps public section scoped with its own
  // background/font context while staying inside the root ThemeProvider.
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      {children}
    </div>
  );
}
