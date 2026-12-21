export type FormKind = "contact" | "member" | "volunteer" | "partner" | "donation";
export type FormspreeResult = "success" | "error" | "unconfigured";

const environmentKeys: Record<FormKind, string> = {
  contact: "VITE_FORMSPREE_CONTACT",
  member: "VITE_FORMSPREE_MEMBER",
  volunteer: "VITE_FORMSPREE_VOLUNTEER",
  partner: "VITE_FORMSPREE_PARTNER",
  donation: "VITE_FORMSPREE_DONATION",
};

export function getFormspreeEndpoint(kind: FormKind) {
  const formId: unknown = import.meta.env[environmentKeys[kind]] ?? "xaejpbok";
  return typeof formId === "string" && /^[a-zA-Z0-9]+$/.test(formId) ? `https://formspree.io/f/${formId}` : null;
}

export async function submitToFormspree(kind: FormKind, data: FormData): Promise<FormspreeResult> {
  const endpoint = getFormspreeEndpoint(kind);
  if (!endpoint) return "unconfigured";

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
    });
    return response.ok ? "success" : "error";
  } catch {
    return "error";
  }
}
