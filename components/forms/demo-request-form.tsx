"use client";

import { FormEvent, useState } from "react";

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
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      setStatus("error");
      setErrorMessage("Missing Web3Forms access key. Add NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY.");
      return;
    }

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: "New Nikhil Library demo request",
        from_name: "Nikhil Library Website",
        name: formData.name,
        email: formData.email,
        institution: formData.institution,
        library_type: formData.libraryType,
        message: formData.message,
      }),
    });

    const result = (await response.json()) as { success?: boolean; message?: string };

    if (!response.ok || !result.success) {
      setStatus("error");
      setErrorMessage(result.message || "Unable to send your request right now.");
      return;
    }

    setStatus("success");
    setFormData(initialState);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[1.75rem] border border-white/10 bg-[#0b1224]/80 p-6 shadow-[0_24px_80px_rgba(7,11,24,0.35)]"
    >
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
            By submitting, your team can request a demo or implementation guidance. Messages are
            sent through Web3Forms to the admin email.
          </p>
          {status === "success" ? (
            <p className="mt-2 text-accent-secondary">
              Thanks. Your demo request was sent successfully.
            </p>
          ) : null}
          {status === "error" ? <p className="mt-2 text-rose-300">{errorMessage}</p> : null}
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
  );
}
