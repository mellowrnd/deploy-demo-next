export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({ app: "deploy-demo-next", message: "Hello from a Next.js route handler", node: process.version, time: new Date().toISOString() });
}
