"use client";

import { useState } from "react";

const CONTACT_EMAIL = "sales@coderegimetechnologies.com";

export default function SubscribeForm() {
  const [email, setEmail] = useState("");

  const onSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent("Subscribe to updates");
    const body = encodeURIComponent("Please subscribe this email address: " + email);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <form id="newsletter-form" className="sf" onSubmit={onSubmit}>
      <input
        type="email"
        required
        placeholder="Your email address"
        aria-label="Email address"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />
      <button type="submit" aria-label="Subscribe">→</button>
    </form>
  );
}
