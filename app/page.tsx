// Rendered on the server for every visit, so the time below is the server's.
export const dynamic = "force-dynamic";

const VERSION = "1.0.0";

export default function Home() {
  return (
    <main>
      <h1>{process.env.NEXT_PUBLIC_SITE_NAME ?? "Deploy demo"}</h1>
      <p>A Next.js app, built and running on MellowHost.</p>
      <div className="card">
        <p>Version: <code>{VERSION}</code></p>
        <p>Rendered on the server at <code>{new Date().toISOString()}</code></p>
        <p>API: <a href="/api/hello"><code>/api/hello</code></a></p>
      </div>
    </main>
  );
}
