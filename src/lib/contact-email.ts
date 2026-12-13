export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export async function sendContactEmail(input: ContactMessage): Promise<void> {
  const name = input.name.trim();
  const email = input.email.trim();
  const subject = input.subject.trim();
  const message = input.message.trim();
  if (!name || !subject || !message) throw new Error("Please fill in every field.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Please enter a valid email address.");
  }

  // EmailJS public keys are designed for browser use; the recipient is configured in the template.
  const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: "service_9gfddcf",
      template_id: "template_7j1lv4u",
      user_id: "qmEMasQGRsy3KDlau",
      template_params: {
        name,
        from_name: name,
        email,
        from_email: email,
        reply_to: email,
        subject,
        title: subject,
        message,
        to_name: "Pratham Jadhav",
        to_email: "prathamjadhav25102004@gmail.com",
        time: new Date().toISOString(),
      },
    }),
  });
  if (!response.ok) {
    const details = await response.text();
    console.error(`EmailJS submission failed [${response.status}]: ${details}`);
    throw new Error("Your message could not be sent. Please try again or email me directly.");
  }
}