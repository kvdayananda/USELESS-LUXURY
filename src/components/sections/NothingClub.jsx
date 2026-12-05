import { useState } from "react";
import { Check } from "lucide-react";
import { Badge } from "../common/Badge";
import { Button } from "../common/Button";
import { SectionHeader } from "../common/SectionHeader";

const PERKS = [
  "Priority waitlist access to objects we may never produce.",
  "Annual complimentary update confirming nothing has changed.",
  "Private invitations to empty gallery viewings.",
];

export function NothingClub() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [joined, setJoined] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setError("Please enter a patron email address to test the demo.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Please enter a valid email format (e.g. patron@maison-useless.example).");
      return;
    }
    setError("");
    setJoined(true);
  };

  return (
    <section
      id="club"
      className="border-b border-border bg-background px-6 py-24 lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-5xl border border-border bg-surface p-8 sm:p-12 lg:p-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <Badge accent="olive">By Invitation • Zero Benefits</Badge>
            <SectionHeader
              eyebrow="Private Membership"
              title="JOIN THE CLUB OF ABSOLUTELY NOTHING."
              description="Become a patron of the USELESS™ inner circle and receive periodic updates on absolutely nothing."
              className="mt-4"
            />
            <ul className="mt-6 space-y-2.5 text-xs font-medium text-[#5F5E53]">
              {PERKS.map((perk) => (
                <li key={perk} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-brass" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            {joined ? (
              <div className="border border-accent/40 bg-accent/10 p-6 text-center">
                <div className="mx-auto flex h-10 w-10 items-center justify-center border border-accent/40 text-accent">
                  <Check className="h-5 w-5" />
                </div>
                <p className="mt-4 text-xl font-extrabold text-primary">
                  Application Noted.
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#5F5E53]">
                  <span className="font-semibold text-primary">{email}</span> has been
                  acknowledged in this local demo. Expect nothing in your inbox.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-6"
                  onClick={() => {
                    setJoined(false);
                    setEmail("");
                  }}
                >
                  Reset Demo Form
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="club-email"
                    className="mb-2 block text-[11px] font-bold uppercase tracking-widest text-brass"
                  >
                    Patron Correspondence
                  </label>
                  <input
                    id="club-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError("");
                    }}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? "club-email-error" : undefined}
                    placeholder="patron@maison-useless.example"
                    className={`min-h-[44px] w-full border bg-background px-4 py-3 text-sm text-primary placeholder:text-muted focus:outline-none ${
                      error
                        ? "border-primary ring-1 ring-primary"
                        : "border-border focus:border-primary"
                    }`}
                  />
                  {error && (
                    <p
                      id="club-email-error"
                      role="alert"
                      className="mt-2 text-xs font-semibold text-primary"
                    >
                      {error}
                    </p>
                  )}
                </div>
                <Button type="submit" variant="primary" className="w-full">
                  Request Membership
                </Button>
                <p className="text-[11px] font-medium text-muted">
                  Privacy notice: Local frontend demonstration only. No email
                  addresses are stored or transmitted.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
