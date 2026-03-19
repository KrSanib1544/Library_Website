"use client";

import { FormEvent, useRef, useState } from "react";

const initialState = {
  name: "",
  email: "",
  institution: "",
  accessType: "",
  message: "",
};

export function PortalSetupForm() {
  const [formData, setFormData] = useState(initialState);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const hasSubmittedRef = useRef(false);

  function handleSubmit(_event: FormEvent<HTMLFormElement>) {
    hasSubmittedRef.current = true;
    setStatus("submitting");
  }

  function handleFrameLoad() {
    if (!hasSubmittedRef.current) {
      return;
    }

    setStatus("success");
    setFormData(initialState);
    hasSubmittedRef.current = false;
  }

  return (
    <>
      <iframe
        name="portal-setup-target"
        title="Portal setup submission target"
        className="hidden"
        onLoad={handleFrameLoad}
      />
      <form
        action="https://formsubmit.co/5e92f74cc3ca5e5f9dfdb4239928fe93"
        method="POST"
        target="portal-setup-target"
        onSubmit={handleSubmit}
        className="mt-8 grid gap-5"
      >
        <input type="hidden" name="_subject" value="Private portal setup inquiry" />
        <input type="hidden" name="_template" value="table" />
        <input
          type="hidden"
          name="_autoresponse"
          value="Thank you for contacting Nikhil Library. Your secure portal setup inquiry has been received successfully. Our admin team will review your requirements and contact you soon."
        />
        <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="grid gap-2 text-sm text-white">
            Full Name
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={(event) => setFormData((current) => ({ ...current, name: event.target.value }))}
              placeholder="Rahul Desai"
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-muted-foreground focus:border-accent-secondary/50"
            />
          </label>
          <label className="grid gap-2 text-sm text-white">
            Email Address
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={(event) => setFormData((current) => ({ ...current, email: event.target.value }))}
              placeholder="admin@institution.edu"
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-muted-foreground focus:border-accent-secondary/50"
            />
          </label>
          <label className="grid gap-2 text-sm text-white">
            Institution
            <input
              type="text"
              name="institution"
              required
              value={formData.institution}
              onChange={(event) =>
                setFormData((current) => ({ ...current, institution: event.target.value }))
              }
              placeholder="Meridian College Network"
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-muted-foreground focus:border-accent-secondary/50"
            />
          </label>
          <label className="grid gap-2 text-sm text-white">
            Preferred access type
            <select
              name="access_type"
              required
              value={formData.accessType}
              onChange={(event) =>
                setFormData((current) => ({ ...current, accessType: event.target.value }))
              }
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-accent-secondary/50"
            >
              <option value="" disabled className="bg-[#0b1224] text-muted-foreground">
                Select one
              </option>
              <option value="Members only" className="bg-[#0b1224]">
                Members only
              </option>
              <option value="Members and staff" className="bg-[#0b1224]">
                Members and staff
              </option>
              <option value="Multi-branch portal" className="bg-[#0b1224]">
                Multi-branch portal
              </option>
            </select>
          </label>
        </div>

        <label className="grid gap-2 text-sm text-white">
          Privacy and login requirements
          <textarea
            name="message"
            required
            rows={5}
            value={formData.message}
            onChange={(event) => setFormData((current) => ({ ...current, message: event.target.value }))}
            placeholder="We need secure sign-in for librarians and members, with role-based privacy for borrowing history and account information."
            className="rounded-[1.5rem] border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-muted-foreground focus:border-accent-secondary/50"
          />
        </label>

        <div className="rounded-[1.5rem] border border-white/8 bg-white/5 px-5 py-4">
          <p className="text-sm leading-6 text-muted-foreground">
            Privacy note: this page adds a portal entry point and setup request flow. To
            truly ensure each user's privacy, the next step is integrating secure
            authentication and protected user data on the backend.
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-md text-sm leading-6 text-muted-foreground">
            <p>Use this to request a secure login system for your library website.</p>
            {status === "success" ? (
              <p className="mt-2 text-accent-secondary">
                Thanks. Your portal setup request was sent successfully on this page.
              </p>
            ) : null}
          </div>
          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-semibold tracking-[0.02em] text-white shadow-[0_16px_40px_rgba(99,103,255,0.35)] hover:-translate-y-0.5 hover:bg-[#7578ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-[#070b18] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === "submitting" ? "Sending..." : "Request Secure Setup"}
          </button>
        </div>
      </form>
    </>
  );
}
