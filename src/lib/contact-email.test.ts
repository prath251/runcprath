import { afterEach, describe, expect, it, vi } from "vitest";
import { sendContactEmail } from "./contact-email";

const message = {
  name: "Portfolio Test",
  email: "visitor@example.com",
  subject: "Project enquiry",
  message: "I would like to discuss a project.",
};

afterEach(() => vi.unstubAllGlobals());

describe("EmailJS contact delivery", () => {
  it("sends the visitor's message using the supplied EmailJS account and Gmail destination", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response("OK", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    await sendContactEmail(message);
    expect(fetchMock).toHaveBeenCalledWith("https://api.emailjs.com/api/v1.0/email/send", expect.objectContaining({ method: "POST" }));
    const request = fetchMock.mock.calls[0]?.[1] as RequestInit | undefined;
    expect(JSON.parse(String(request?.body))).toMatchObject({
      service_id: "service_9gfddcf",
      template_id: "template_7j1lv4u",
      user_id: "qmEMasQGRsy3KDlau",
      template_params: { ...message, reply_to: "visitor@example.com", to_email: "prathamjadhav25102004@gmail.com" },
    });
  });

  it("does not report success when EmailJS rejects a submission", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("Invalid template", { status: 400 })));
    await expect(sendContactEmail(message)).rejects.toThrow("Your message could not be sent");
  });

  it("rejects invalid visitor emails before sending", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    await expect(sendContactEmail({ ...message, email: "not-an-email" })).rejects.toThrow("valid email address");
    expect(fetchMock).not.toHaveBeenCalled();
  });
});