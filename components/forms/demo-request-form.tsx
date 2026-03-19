"use client";

import { FormEvent, useRef, useState } from "react";

const initialState = {
  name: "",
  email: "",
  institution: "",
  libraryType: "",
  message: "",
};

export function DemoRequestForm() {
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
        name="demo-request-target"
        title="Demo request submission target"
        className="hidden"
        onLoad={handleFrameLoad}
      />
      <form
        action="https://formsubmit.co/5e92f74cc3ca5e5f9dfdb4239928fe93"
        method="POST"
        target="demo-request-target"
        onSubmit={handleSubmit}
        className="rounded-[1.75rem] border border-white/10 bg-[#0b1224]/80 p-6 shadow-[0_24px_80px_rgba(7,11,24,0.35)]"
      >
        <input type="hidden" name="_subject" value="New Nikhil Library demo request" />
        <input type="hidden" name="_template" value="table" />
        <input
          type="hidden"
          name="_autoresponse"
          value="Thank you for contacting Nikhil Library. Your demo request has been received successfully. Our admin team will review your inquiry and contact you soon."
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
              placeholder="Asha Menon"
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-muted-foreground focus:border-accent-secondary/50"
            />
          </label>
          <label className="grid gap-2 text-sm text-white">
            Work Email
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={(event) => setFormData((current) => ({ ...current, email: event.target.value }))}
              placeholder="library@institution.edu"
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
              placeholder="Northfield College"
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-muted-foreground focus:border-accent-secondary/50"
            />
          </label>
          <label className="grid gap-2 text-sm text-white">
            Library Type
            <select
              name="library_type"
              required
              value={formData.libraryType}
              onChange={(event) =>
                setFormData((current) => ({ ...current, libraryType: event.target.value }))
              }
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-accent-secondary/50"
            >
              <option value="" disabled className="bg-[#0b1224] text-muted-foreground">
                Select one
              </option>
              <option value="School" className="bg-[#0b1224]">
                School
              </option>
              <option value="College" className="bg-[#0b1224]">
                College
              </option>
              <option value="Institution" className="bg-[#0b1224]">
                Institution
              </option>
              <option value="Public Library" className="bg-[#0b1224]">
                Public Library
              </option>
            </select>
          </label>
        </div>
        <label className="mt-5 grid gap-2 text-sm text-white">
          What do you want to improve?
          <textarea
            name="message"
            required
            rows={5}
            value={formData.message}
            onChange={(event) => setFormData((current) => ({ ...current, message: event.target.value }))}
            placeholder="We want to improve online borrowing, member records, and fine calculation before the next term."
            className="rounded-[1.5rem] border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-muted-foreground focus:border-accent-secondary/50"
          />
        </label>
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-md text-sm leading-6 text-muted-foreground">
            <p>
              By submitting, your team can request a demo, implementation guidance, or a
              private portal consultation. A confirmation email should also be sent to the
              registered address.
            </p>
            {status === "success" ? (
              <p className="mt-2 text-accent-secondary">
                Thanks. Your demo request was sent successfully without leaving this page.
              </p>
            ) : null}
          </div>
          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-semibold tracking-[0.02em] text-white shadow-[0_16px_40px_rgba(99,103,255,0.35)] hover:-translate-y-0.5 hover:bg-[#7578ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-[#070b18] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === "submitting" ? "Sending..." : "Request a Demo"}
          </button>
        </div>
      </form>
    </>
  );
}
