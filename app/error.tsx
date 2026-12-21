"use client";

import { useEffect } from "react";
import Button from "@/components/ui/Button";
import { CONTACT_EMAIL } from "@/lib/constants";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="pt-28 pb-section" role="alert">
      <div className="container-main max-w-2xl">
        <h1 className="text-display-sm text-ink">This page didn&apos;t load.</h1>
        <p className="text-body-lg text-muted mt-4">
          Something went wrong on our side. Trying again usually fixes it. If it keeps happening, email{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-semibold text-brand-700 underline decoration-brand-300 underline-offset-4 hover:decoration-brand-700"
          >
            {CONTACT_EMAIL}
          </a>
          {error.digest ? (
            <>
              {" "}
              and mention reference <code className="tabular text-ink bg-wash px-1.5 py-0.5 rounded-sm">{error.digest}</code>
            </>
          ) : null}
          .
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button onClick={reset}>Try again</Button>
          <Button href="/" variant="secondary">
            Go to the home page
          </Button>
        </div>
      </div>
    </section>
  );
}
