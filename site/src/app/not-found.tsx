import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="bg-ink pt-[160px] pb-32 text-center text-white">
      <div className="wrap max-w-[640px]">
        <div className="eyebrow text-accent-2">404</div>
        <h1 className="h1 mt-4">This line went to voicemail.</h1>
        <p className="mt-5 text-lg text-mist">The page you&apos;re looking for doesn&apos;t exist. Let&apos;s get you somewhere useful.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">
            GO TO HOMEPAGE
          </Link>
          <Link href="/book-a-demo" className="btn-ghost">
            BOOK A DEMO
          </Link>
        </div>
      </div>
    </section>
  );
}
