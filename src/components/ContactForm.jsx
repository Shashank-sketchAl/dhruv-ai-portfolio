import { useState } from "react";

const ENDPOINT = "https://formsubmit.co/ajax/singhshashankcg@gmail.com";
const field =
  "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-indigo-400 focus:outline-none";

function ContactForm() {
  const [status, setStatus] = useState("idle");

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");

    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, _subject: `Portfolio message from ${data.name}` }),
      });
      const result = await response.json();
      if (!response.ok || String(result.success) !== "true") throw new Error(result.message);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-10 grid max-w-2xl gap-4">
      <div className="grid gap-4 md:grid-cols-2">
        <input name="name" required maxLength={100} placeholder="Your name" aria-label="Your name" className={field} />
        <input name="email" type="email" required maxLength={150} placeholder="Your email" aria-label="Your email" className={field} />
      </div>
      <textarea name="message" required maxLength={3000} rows={5} placeholder="Your message" aria-label="Your message" className={field} />
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" />
      <button
        type="submit"
        disabled={status === "sending"}
        className="justify-self-start rounded-full bg-white px-6 py-3 text-sm font-medium text-black disabled:opacity-50"
      >
        {status === "sending" ? "Sending…" : "Send Message"}
      </button>
      <p role="status" className="text-sm text-white/60">
        {status === "sent" && "Thank you. Your message has been sent."}
        {status === "error" && "The message could not be sent. Please email me using the link below."}
      </p>
    </form>
  );
}

export default ContactForm;
