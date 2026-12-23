import { useRef, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, LoaderCircle, Send } from "lucide-react";
import { getFormspreeEndpoint, submitToFormspree, type FormKind } from "@/lib/forms";
import { site } from "@/data/site";

const labels: Record<FormKind, { title: string; message: string; submit: string }> = {
  contact: {
    title: "Votre message",
    message: "Comment pouvons-nous vous aider ?",
    submit: "Envoyer le message",
  },
  member: {
    title: "Votre demande d’adhésion",
    message: "Vos motivations et votre disponibilité",
    submit: "Envoyer ma demande",
  },
  volunteer: {
    title: "Votre proposition de bénévolat",
    message: "Vos compétences, envies et disponibilités",
    submit: "Envoyer ma candidature",
  },
  partner: {
    title: "Votre proposition de partenariat",
    message: "Votre organisation et votre proposition",
    submit: "Envoyer la proposition",
  },
  donation: {
    title: "Information sur votre don",
    message: "Votre message (numéro utilisé, souhait de reçu, destination du don)",
    submit: "Envoyer l’information",
  },
};

type Extra = { name: string; label: string; required?: boolean; options?: string[] };
const extras: Partial<Record<FormKind, Extra[]>> = {
  member: [{ name: "ville", label: "Ville ou commune", required: true }, { name: "profession", label: "Profession ou activité" }],
  volunteer: [
    { name: "domaine", label: "Domaine souhaité", required: true, options: ["Éducation et enfance", "Santé et prévention", "Événements et logistique", "Communication et médias", "Autre"] },
    { name: "disponibilite", label: "Disponibilité", required: true, options: ["Ponctuelle", "Quelques heures par semaine", "Régulière", "Week-ends uniquement"] },
  ],
  partner: [
    { name: "organisation", label: "Nom de l’organisation", required: true },
    { name: "type_organisation", label: "Type d’organisation", required: true, options: ["Institution publique", "Entreprise", "Association ou ONG", "Établissement scolaire", "Média", "Autre"] },
    { name: "collaboration", label: "Collaboration envisagée", required: true, options: ["Financement", "Appui logistique ou matériel", "Expertise ou formation", "Visibilité et communication", "Projet commun"] },
    { name: "site_web", label: "Site web ou page de l’organisation" },
  ],
  donation: [{ name: "montant", label: "Montant versé (FCFA)" }, { name: "operateur", label: "Opérateur utilisé", options: ["MTN MoMo", "Moov Money"] }],
};

function formText(data: FormData, key: string) {
  const value = data.get(key);
  return typeof value === "string" ? value : "";
}

export function EngagementForm({ kind }: { kind: FormKind }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error" | "email">("idle");
  const configured = getFormspreeEndpoint(kind) !== null;
  const copy = labels[kind];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    if (data.get("_gotcha")) return;

    if (!configured) { // repli e-mail (jamais utilisé : identifiant intégré)
      const subject = encodeURIComponent(`${copy.title} — ${formText(data, "name")}`);
      const body = encodeURIComponent(
        `Nom : ${formText(data, "name")}\nE-mail : ${formText(data, "email")}\nTéléphone : ${formText(data, "phone")}\n\n${formText(data, "message")}`,
      );
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      setStatus("email");
      return;
    }

    setStatus("loading");
    const result = await submitToFormspree(kind, data);
    if (result === "success") {
      setStatus("success");
      formRef.current?.reset();
    } else if (result === "unconfigured") {
      setStatus("error");
    } else {
      setStatus("error");
    }
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="rounded-[2rem] bg-background p-6 shadow-xl shadow-forest/5 md:p-10"
      noValidate={false}
    >
      <input type="hidden" name="_subject" value={`SP-ONG : ${copy.title}`} />
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="text-sm font-semibold text-forest">
          {kind === "partner" ? "Nom du contact" : "Nom complet"}{" "}
          <span className="text-terra" aria-hidden="true">
            *
          </span>
          <input
            name="name"
            type="text"
            autoComplete="name"
            required
            minLength={2}
            className="mt-2 min-h-13 w-full rounded-xl border border-input bg-background px-4 font-normal outline-hidden transition-colors focus:border-primary"
            placeholder="Votre nom et prénom"
          />
        </label>
        <label className="text-sm font-semibold text-forest">
          Adresse e-mail{" "}
          <span className="text-terra" aria-hidden="true">
            *
          </span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            className="mt-2 min-h-13 w-full rounded-xl border border-input bg-background px-4 font-normal outline-hidden transition-colors focus:border-primary"
            placeholder="vous@exemple.com"
          />
        </label>
        <label className="text-sm font-semibold text-forest sm:col-span-2">
          Téléphone <span className="font-normal text-muted-foreground">(facultatif)</span>
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            className="mt-2 min-h-13 w-full rounded-xl border border-input bg-background px-4 font-normal outline-hidden transition-colors focus:border-primary"
            placeholder="Votre numéro de téléphone"
          />
        </label>
        {(extras[kind] ?? []).map((f) => (
          <label key={f.name} className="text-sm font-semibold text-forest">
            {f.label} {f.required ? <span className="text-terra" aria-hidden="true">*</span> : <span className="font-normal text-muted-foreground">(facultatif)</span>}
            {f.options ? (
              <select name={f.name} required={f.required} defaultValue="" className="mt-2 min-h-13 w-full rounded-xl border border-input bg-background px-4 font-normal outline-hidden focus:border-primary">
                <option value="" disabled>Choisir</option>
                {f.options.map((o) => <option key={o}>{o}</option>)}
              </select>
            ) : (
              <input name={f.name} type="text" required={f.required} className="mt-2 min-h-13 w-full rounded-xl border border-input bg-background px-4 font-normal outline-hidden focus:border-primary" />
            )}
          </label>
        ))}
        <label className="text-sm font-semibold text-forest sm:col-span-2">
          {copy.message}{" "}
          <span className="text-terra" aria-hidden="true">
            *
          </span>
          <textarea
            name="message"
            required
            minLength={10}
            rows={6}
            className="mt-2 w-full resize-y rounded-xl border border-input bg-background p-4 font-normal outline-hidden transition-colors focus:border-primary"
            placeholder="Écrivez votre message ici…"
          />
        </label>
      </div>
      <div className="absolute -left-[10000px] top-auto size-px overflow-hidden" aria-hidden="true">
        <label>
          Ne pas remplir
          <input name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="mt-6 flex cursor-pointer items-start gap-3 text-sm leading-6 text-muted-foreground">
        <input
          name="consent"
          type="checkbox"
          required
          value="yes"
          className="mt-1 size-4 shrink-0 accent-primary"
        />
        <span>
          J’accepte que les informations saisies soient utilisées pour répondre à ma demande,
          conformément à la politique de confidentialité.{" "}
          <span className="text-terra" aria-hidden="true">
            *
          </span>
        </span>
      </label>
      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-7 inline-flex min-h-13 w-full items-center justify-center gap-3 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground transition-transform hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70 sm:w-auto"
      >
        {status === "loading" ? (
          <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="size-4" aria-hidden="true" />
        )}
        {status === "loading"
          ? "Envoi en cours..."
          : configured
            ? copy.submit
            : "Préparer un e-mail"}
      </button>
      <div aria-live="polite">
        {status === "success" && (
          <p
            role="status"
            className="mt-6 flex gap-3 rounded-xl bg-secondary p-4 text-sm leading-6 text-secondary-foreground"
          >
            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
            Merci, votre demande a bien été transmise.
          </p>
        )}
        {status === "error" && (
          <p
            role="alert"
            className="mt-6 flex gap-3 rounded-xl bg-paper p-4 text-sm leading-6 text-foreground"
          >
            <AlertCircle className="mt-0.5 size-5 shrink-0 text-terra" aria-hidden="true" />
            L’envoi n’a pas abouti. Réessayez ou écrivez directement à{" "}
            <a className="font-semibold underline" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            .
          </p>
        )}
        {status === "email" && (
          <p
            role="status"
            className="mt-6 flex gap-3 rounded-xl bg-paper p-4 text-sm leading-6 text-muted-foreground"
          >
            Votre demande a été préparée dans votre messagerie. Vérifiez-la puis envoyez l’e-mail
            pour la transmettre.
          </p>
        )}
      </div>
    </form>
  );
}
