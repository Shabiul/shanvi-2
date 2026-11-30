// Client helper: send a copy of an enquiry to /api/enquiry (Google Sheet register). Never blocks or throws,
// so the WhatsApp hand-off in the form always happens even if recording fails.

export type Enquiry = {
  form: "contact" | "popup" | "booking";
  name?: string;
  phone?: string;
  email?: string;
  service?: string;
  trip?: string;
  pax?: string | number;
  date?: string;
  pickup?: string;
  destination?: string;
  message?: string;
  consent?: string;
  website?: string; // honeypot
};

export function recordEnquiry(e: Enquiry) {
  try {
    const body = JSON.stringify({ ...e, page: location.pathname + location.search });
    // sendBeacon survives the switch to the WhatsApp app on phones; text/plain keeps it a simple request.
    if (navigator.sendBeacon?.("/api/enquiry", new Blob([body], { type: "text/plain;charset=UTF-8" }))) return;
    fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "text/plain;charset=UTF-8" }, body, keepalive: true }).catch(() => {});
  } catch {
    // recording is best-effort; the enquiry still goes out on WhatsApp
  }
}
