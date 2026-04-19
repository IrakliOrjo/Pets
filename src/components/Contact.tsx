"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "submitting" | "success" | "error";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  dogName: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const update =
    (field: keyof typeof initialForm) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(
          (data as { error?: string }).error ??
            "Couldn't send your note. Try again in a moment."
        );
      }

      setStatus("success");
      setForm(initialForm);
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong."
      );
    }
  }

  const inputClasses =
    "w-full bg-cream border border-sage/20 rounded-2xl px-5 py-4 text-bark placeholder:text-bark/40 font-medium focus:outline-none focus:ring-2 focus:ring-sage/50 focus:border-sage transition-all";

  return (
    <section id="contact" className="py-24 bg-sage/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-2 space-y-6">
            <div className="inline-flex items-center gap-2 bg-sunny/30 text-terracotta px-4 py-1.5 rounded-full font-bold text-sm">
              <span
                className="material-symbols-outlined text-sm"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                mark_email_read
              </span>
              Drop us a sniff
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-bark leading-tight">
              Let&apos;s meet your pup.
            </h2>
            <p className="text-lg text-bark/70 font-medium leading-relaxed">
              Tell us a little about your dog and we&apos;ll set up a friendly
              meet &amp; greet at your favorite local park.
            </p>

            <div className="bg-cream rounded-[2rem] p-8 border border-sage/10 space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-sunny/30 flex items-center justify-center text-terracotta shrink-0">
                  <span className="material-symbols-outlined">schedule</span>
                </div>
                <div>
                  <p className="font-bold text-bark">Walks 7 days a week</p>
                  <p className="text-sm text-bark/60 font-medium">
                    Mornings, midday, and golden-hour slots.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-sage/20 flex items-center justify-center text-sage shrink-0">
                  <span className="material-symbols-outlined">map</span>
                </div>
                <div>
                  <p className="font-bold text-bark">Oak Ridge · Maple Square · River Path</p>
                  <p className="text-sm text-bark/60 font-medium">
                    Hyper-local, on foot, no van rides.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-terracotta/15 flex items-center justify-center text-terracotta shrink-0">
                  <span className="material-symbols-outlined">forum</span>
                </div>
                <div>
                  <p className="font-bold text-bark">We reply within a day</p>
                  <p className="text-sm text-bark/60 font-medium">
                    Usually much sooner — we love new pups.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-3 bg-cream rounded-[2.5rem] p-8 md:p-12 border border-sage/10 shadow-sm space-y-6"
            noValidate
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label
                  htmlFor="name"
                  className="block text-sm font-bold text-bark/80"
                >
                  Your name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={update("name")}
                  placeholder="Alex Rivera"
                  className={inputClasses}
                />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="block text-sm font-bold text-bark/80"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={update("email")}
                  placeholder="alex@example.com"
                  className={inputClasses}
                />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="phone"
                  className="block text-sm font-bold text-bark/80"
                >
                  Phone <span className="text-bark/40 font-medium">(optional)</span>
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={update("phone")}
                  placeholder="(555) 123-4567"
                  className={inputClasses}
                />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="dogName"
                  className="block text-sm font-bold text-bark/80"
                >
                  Dog&apos;s name
                </label>
                <input
                  id="dogName"
                  name="dogName"
                  type="text"
                  value={form.dogName}
                  onChange={update("dogName")}
                  placeholder="Biscuit"
                  className={inputClasses}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="message"
                className="block text-sm font-bold text-bark/80"
              >
                Tell us about your pup
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={update("message")}
                placeholder="Breed, age, energy level, favorite parks, anything we should know..."
                className={inputClasses}
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex justify-center items-center gap-2 bg-terracotta text-white px-8 py-4 rounded-full font-bold shadow-md hover:shadow-xl hover:bg-terracotta/90 transition-all text-lg disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === "submitting" ? (
                  <>
                    <span className="material-symbols-outlined animate-spin">
                      progress_activity
                    </span>
                    Sending…
                  </>
                ) : (
                  <>
                    Send our way
                    <span className="material-symbols-outlined">send</span>
                  </>
                )}
              </button>

              {status === "success" && (
                <p className="font-bold text-sage flex items-center gap-2">
                  <span
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    check_circle
                  </span>
                  Got it — we&apos;ll be in touch shortly.
                </p>
              )}
              {status === "error" && (
                <p className="font-bold text-terracotta flex items-center gap-2">
                  <span className="material-symbols-outlined">error</span>
                  {errorMessage}
                </p>
              )}
            </div>

            <p className="text-xs text-bark/50 font-medium">
              By sending this form you agree to be contacted about a meet &amp;
              greet. We don&apos;t share your info — ever.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
