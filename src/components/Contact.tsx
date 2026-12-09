"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { Copy, Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import SectionHeading from "@/components/SectionHeading";

const EMAIL_ADDRESS = "ayushkhatri.dev@gmail.com";

type ContactFormProps = {
  onSuccess?: () => void;
};

export const ContactForm = ({ onSuccess }: ContactFormProps) => {
  const formId = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const phoneInput = useRef<HTMLInputElement>(null);


  const copyEmailToClipboard = async () => {
    try { await navigator.clipboard.writeText(EMAIL_ADDRESS); toast.success("Email address copied!"); }
    catch { toast.error("Unable to copy. Please select the email address to copy it."); }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    if (!name.trim() || !email.trim() || !phone.trim() || !message.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    const phoneDigits = phone.replace(/\D/g, "");
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      setError("Enter a WhatsApp number with 7–15 digits, including your country code.");
      phoneInput.current?.focus();
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Your message could not be sent. Please try again.");
        return;
      }
      toast.success(data.message || "Message sent successfully!");
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
      onSuccess?.();
    } catch {
      setError("Your message could not be sent. Please try again, or use the email address below.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const fields = [
    {
      id: "name",
      label: "Name",
      node: <Input id={`${formId}-name`} name="name" autoComplete="name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required className="h-11 border-border/40 bg-muted/20 md:text-base focus-visible:border-primary/40" />,
    },
    {
      id: "email",
      label: "Email",
      node: <Input id={`${formId}-email`} name="email" type="email" autoComplete="email" placeholder="your.email@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="h-11 border-border/40 bg-muted/20 md:text-base focus-visible:border-primary/40" />,
    },
    {
      id: "phone",
      label: "WhatsApp number",
      node: (
        <div className="space-y-1.5">
          <Input
            ref={phoneInput}
            id={`${formId}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            minLength={7}
            maxLength={24}
            aria-describedby={`${formId}-phone-hint`}
            className="h-11 border-border/40 bg-muted/20 md:text-base focus-visible:border-primary/40"
          />
          <p id={`${formId}-phone-hint`} className="text-pretty text-sm text-muted-foreground">
            Include your country code so I can reply on WhatsApp.
          </p>
        </div>
      ),
    },
  ];

  return (
    <div className="border-t border-border/40">
      <form onSubmit={handleSubmit} aria-busy={isSubmitting}>
        {fields.map((field, index) => (
          <div key={field.id} className="grid gap-2 border-b border-border/40 py-3 sm:grid-cols-[2rem_7rem_1fr] sm:items-center sm:gap-4">
            <span className="hidden font-mono text-sm text-muted-foreground sm:block">0{index + 1}</span>
            <label htmlFor={`${formId}-${field.id}`} className="text-sm text-muted-foreground">{field.label}</label>
            {field.node}
          </div>
        ))}
        <div className="grid gap-2 border-b border-border/40 py-3 sm:grid-cols-[2rem_7rem_1fr] sm:items-start sm:gap-4">
          <span className="hidden pt-3 font-mono text-sm text-muted-foreground sm:block">04</span>
          <label htmlFor={`${formId}-message`} className="pt-0 text-sm text-muted-foreground sm:pt-3">Message</label>
          <Textarea id={`${formId}-message`} name="message" placeholder="Your message here..." value={message} onChange={(e) => setMessage(e.target.value)} required rows={4} className="min-h-28 resize-y border-border/40 bg-muted/20 md:text-base focus-visible:border-primary/40" />
        </div>
        {error && <p role="alert" className="py-3 text-base leading-6 text-foreground">{error}</p>}
        <div className="flex justify-start py-3">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? <><Loader2 className="animate-spin" />Sending...</> : <><Send />Send Message</>}
          </Button>
        </div>
      </form>
      <div className="flex flex-col gap-3 rounded-lg border border-border bg-background px-4 py-3 sm:flex-row sm:items-start">
        <p className="text-pretty text-sm text-muted-foreground">Or reach me directly at: <span className="break-all font-mono text-foreground">{EMAIL_ADDRESS}</span></p>
        <Button variant="outline" size="sm" onClick={copyEmailToClipboard}><Copy />Copy</Button>
      </div>
    </div>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="section-shell">
      <SectionHeading title="Get in Touch" description="Have a project or idea in mind? Tell me about it and let’s build something great." />
      <div>
        <ContactForm />
      </div>
    </section>
  );
};

export default Contact;
