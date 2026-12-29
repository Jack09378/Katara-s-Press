import { useState, type FormEvent } from "react";
import { contact } from "./content";
import { Icon } from "./Icon";

export const whatsappUrl = contact.whatsapp
  ? `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Hi Arun, I'd like to discuss a website project.")}`
  : "";

export function Contact() {
  const [status, setStatus] = useState("");
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = [
      "New website enquiry",
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Service: ${data.get("service")}`,
      `Project: ${data.get("message")}`,
    ].join("\n");
    setDraft(body);
    if (contact.endpoint) {
      setBusy(true);
      setStatus("");
      try {
        const response = await fetch(contact.endpoint, {
          method: "POST",
          body: data,
          headers: { Accept: "application/json" },
        });
        if (!response.ok) throw new Error("Enquiry not sent");
        setStatus("Thank you! Your enquiry has been sent.");
        setDraft("");
      } catch {
        setStatus("Could not send the enquiry. Please copy your message and try email or WhatsApp.");
      } finally {
        setBusy(false);
      }
    } else if (contact.email) {
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent("Website project enquiry")}&body=${encodeURIComponent(body)}`;
      setStatus("Your email draft is ready. Send it from your email app to complete the enquiry.");
    } else {
      setStatus("Your enquiry draft is ready. This preview does not send messages yet.");
    }
  }
  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setStatus("Enquiry draft copied. Nothing has been sent.");
    } catch {
      setStatus("Please select and copy the enquiry draft below.");
    }
  }
  return (
    <section id="contact" className="contact-section">
      <div className="contact-heading">
        <h2>Let’s talk.</h2>
        <p>Tell me what you're building. Let’s turn your idea into a website.</p>
      </div>
      <div className="contact-grid">
        <div className="contact-methods">
          <h3>Get in touch</h3>
          {whatsappUrl ? <a className="contact-method" href={whatsappUrl} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp"/><span>WhatsApp <small>Start a conversation</small></span><span aria-hidden="true">↗</span></a> : <div className="contact-method unavailable"><Icon name="whatsapp"/><span>WhatsApp <small>Number to be confirmed</small></span></div>}
          {contact.email ? <a className="contact-method" href={`mailto:${contact.email}`}><Icon name="contact"/><span>Email <small>{contact.email}</small></span><span aria-hidden="true">↗</span></a> : <div className="contact-method unavailable"><Icon name="contact"/><span>Email <small>Address to be confirmed</small></span></div>}
          <p className="contact-note">Based in Ahmedabad, India. Available for remote projects.</p>
        </div>
        <form className="enquiry" onSubmit={submit}>
          <h3>Project enquiry</h3>
          <div className="field-pair">
            <label>Your name<input name="name" autoComplete="name" placeholder="Full name" required maxLength={120}/></label>
            <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254}/></label>
          </div>
          <label>What do you need?
            <select name="service" required defaultValue="">
              <option value="" disabled>Choose a service</option>
              <option>Web design</option><option>Website development</option><option>E-commerce</option><option>Web application</option><option>Maintenance & support</option><option>Something else</option>
            </select>
          </label>
          <label>Tell me about your project<textarea name="message" rows={4} placeholder="Your idea, goals or requirements…" required maxLength={3000}/></label>
          <button className="submit-enquiry" type="submit" disabled={busy}>{busy ? "Sending…" : contact.endpoint ? "Send enquiry" : "Prepare enquiry"} <span aria-hidden="true">↗</span></button>
          {status && <p className="form-status" role="status">{status}</p>}
          {draft && !contact.endpoint && <div className="draft"><textarea aria-label="Prepared enquiry" rows={5} readOnly value={draft}/><button type="button" onClick={copyDraft}>Copy enquiry</button></div>}
          {draft && contact.endpoint && !busy && <div className="draft"><textarea aria-label="Prepared enquiry" rows={5} readOnly value={draft}/><button type="button" onClick={copyDraft}>Copy enquiry</button></div>}
        </form>
      </div>
    </section>
  );
}
