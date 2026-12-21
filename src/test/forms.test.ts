import { afterEach, describe, expect, it, vi } from "vitest";
import { getFormspreeEndpoint, submitToFormspree, type FormKind } from "@/lib/forms";

afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });

describe("Formspree delivery", () => {
  const kinds: FormKind[] = ["contact", "member", "volunteer", "partner", "donation"];
  it.each(kinds)("never claims delivery for an unconfigured %s form", async kind => {
    vi.stubEnv(`VITE_FORMSPREE_${kind.toUpperCase()}`, "");
    const request = vi.fn();
    vi.stubGlobal("fetch", request);
    expect(getFormspreeEndpoint(kind)).toBeNull();
    expect(await submitToFormspree(kind, new FormData())).toBe("unconfigured");
    expect(request).not.toHaveBeenCalled();
  });

  it("accepts only a Formspree identifier, not an arbitrary URL", () => {
    vi.stubEnv("VITE_FORMSPREE_CONTACT", "https://example.com");
    expect(getFormspreeEndpoint("contact")).toBeNull();
  });

  it("reports success only after a successful service response", async () => {
    vi.stubEnv("VITE_FORMSPREE_CONTACT", "testform");
    const request = vi.fn().mockResolvedValue(new Response(null, { status: 200 }));
    vi.stubGlobal("fetch", request);
    expect(await submitToFormspree("contact", new FormData())).toBe("success");
    expect(request).toHaveBeenCalledWith("https://formspree.io/f/testform", expect.objectContaining({ method: "POST" }));
  });

  it("reports an error when the service refuses the submission", async () => {
    vi.stubEnv("VITE_FORMSPREE_CONTACT", "testform");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 422 })));
    expect(await submitToFormspree("contact", new FormData())).toBe("error");
  });

  it("reports an error when the network fails", async () => {
    vi.stubEnv("VITE_FORMSPREE_CONTACT", "testform");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Network unavailable")));
    expect(await submitToFormspree("contact", new FormData())).toBe("error");
  });
});