import RevealObserver from "@/components/RevealObserver";

// /app and /app/store mark their content with data-reveal, which stays hidden until
// RevealObserver adds .is-in. These pages have no site footer to mount it, so it lives here.
export default function AppLayout({ children }: LayoutProps<"/app">) {
  return (
    <>
      {children}
      <RevealObserver />
    </>
  );
}
