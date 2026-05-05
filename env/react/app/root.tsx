import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useRouteLoaderData,
    useLoaderData,
    Link
} from "react-router";
import type { ConfigObject, UpstreamErrorShape } from '~/types/cms';
import { getConfigData } from '~/shared/home-data';

import type { Route } from "./+types/root";
import "./app.css";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
];

export async function loader(): Promise<{ configData: ConfigObject }> {
  return {
    configData: await getConfigData(),
  };
}

export function Layout({ children }: { children: React.ReactNode }) {
  const data = useRouteLoaderData('routes/site-shell');
  const env = data?.homeData?.env;

  return (
      <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#050C1CFF" />
        <Meta />
        <Links />
      </head>
      <body>
      {children}
      <ScrollRestoration />
      <script
          dangerouslySetInnerHTML={{
            __html: `window.ENV = ${JSON.stringify(env)}`,
          }}
      />
      <Scripts />
      </body>
      </html>
  );
}

export default function App() {
  return <Outlet />;
}


export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
    const data = useLoaderData<typeof loader>();
    const config = data?.configData;
    const showDebug = import.meta.env.DEV || Boolean(config?.debugMode);

    console.log({ showDebug, debugMode: config?.debugMode, error });

    let message = 'Oops!';
    let details = 'An unexpected error occurred.';
    let stack: string | undefined;

    let upstreamStatus: number | undefined;
    let upstreamBody: unknown;

    console.log({showDebug, error: error instanceof Error});

    if (isRouteErrorResponse(error)) {

        console.log('is route error response');
        const data = (error.data || {}) as UpstreamErrorShape;

        // Heading text
        message = error.status === 404 ? '404' : 'Error';

        // Default, user-facing details:
        details =
            error.status === 404
                ? 'The requested page could not be found.'
                : error.statusText || details;

        // In DEV, override details with upstream message and show debug info
        if (showDebug) {
            if (data.message) {
                details = data.message;
            }
            upstreamStatus = data.upstreamStatus;
            upstreamBody = data.upstreamBody;
        }
    } else if (showDebug && error && error instanceof Error) {
        // Non-Route errors in dev – show stack
        details = error.message;
        stack = error.stack;
    }

    return (
        <main className="flex items-center justify-center">
            <section className="w-6/8">
                <h1>{message}</h1>
                <p>{details}</p>

                {/* Upstream API debug info – DEV ONLY */}
                {showDebug && typeof upstreamStatus !== 'undefined' && (
                    <section className="mt-4 p-4 border rounded">
                        <h2 className="font-semibold mb-1">Upstream API details</h2>
                        <p>Status: {upstreamStatus}</p>
                        <pre className="w-full p-4 overflow-x-auto mt-2 bg-slate-100">
              <code>{JSON.stringify(upstreamBody, null, 2)}</code>
            </pre>
                    </section>
                )}

                {/* Stack trace (still only in dev + non-RouteErrorResponse) */}
                {stack && (
                    <pre className="w-full p-4 overflow-x-auto mt-4 bg-slate-100">
            <code>{stack}</code>
          </pre>
                )}

                <p className="mt-4">
                    <Link to="/">Home</Link>
                </p>
            </section>
        </main>
    );
}
