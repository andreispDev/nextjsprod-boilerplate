import { siteConfig } from "@/lib/site";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-4 px-6 py-16">
      <h1 className="text-4xl font-semibold tracking-tight">
        {siteConfig.name}
      </h1>
      <p className="text-lg">{siteConfig.description}</p>
      <p>
        Edit <code className="font-mono text-sm">src/app/page.tsx</code> to get
        started.
      </p>
    </main>
  );
}
