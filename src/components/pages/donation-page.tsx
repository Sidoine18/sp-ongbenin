import { useState } from "react";
import { Check, Copy, Smartphone } from "lucide-react";
import { Reveal } from "@/components/common/reveal";
import { EngagementForm } from "@/components/forms/engagement-form";
import { payments } from "@/data/site";

const presets = ["1000", "2000", "5000", "10000"];

function Operator({ op, amount }: { op: (typeof payments)[number]; amount: string }) {
  const [copied, setCopied] = useState(false);
  const code = op.ussd.replace("{m}", amount || "Montant");
  const href = amount ? `tel:${op.ussd.replace("{m}", amount).replace("#", "%23")}` : undefined;
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }
  return (
    <div className="flex flex-col rounded-[2rem] bg-background p-7 shadow-xl shadow-forest/5 md:p-9">
      <h3 className="font-display text-3xl text-forest">{op.name}</h3>
      <p className="mt-1 text-sm text-muted-foreground">Depuis une carte SIM {op.sim}</p>
      <p className="mt-6 break-all rounded-xl bg-paper p-4 font-mono text-sm font-semibold text-forest">{code}</p>
      <p className="mt-3 text-sm text-muted-foreground">Nom affiché avant validation : <strong className="text-forest">{op.recipient}</strong></p>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <a href={href} aria-disabled={!amount} className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-bold ${amount ? "bg-primary text-primary-foreground" : "pointer-events-none bg-muted text-muted-foreground"}`}>
          <Smartphone className="size-4" aria-hidden="true" />Payer avec {op.short}
        </a>
        <button type="button" onClick={copy} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border px-6 text-sm font-bold text-forest">
          {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}{copied ? "Code copié" : "Copier le code"}
        </button>
      </div>
    </div>
  );
}

export function DonationPage() {
  const [amount, setAmount] = useState("");
  return (
    <main>
      <section className="bg-forest py-16 text-primary-foreground md:py-24">
        <div className="container-site">
          <p className="eyebrow text-sun">Faire un don</p>
          <h1 className="mt-7 max-w-4xl font-display text-[clamp(3.5rem,7vw,7rem)] leading-[0.92] tracking-tight">Chaque contribution<br /><em className="text-sun">met l’action en route.</em></h1>
          <p className="mt-8 max-w-xl text-lg leading-8 text-primary-foreground/70">Votre don finance nos actions éducatives et solidaires à Bohicon et dans les communes voisines. Il se fait en quelques secondes, par Mobile Money.</p>
        </div>
      </section>
      <section className="bg-sage py-16 md:py-24">
        <div className="container-site">
          <Reveal>
            <h2 className="font-display text-4xl text-forest">1. Choisissez un montant (FCFA)</h2>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {presets.map((p) => (
                <button key={p} type="button" onClick={() => setAmount(p)} aria-pressed={amount === p} className={`min-h-12 rounded-full px-6 text-sm font-bold ${amount === p ? "bg-forest text-primary-foreground" : "bg-background text-forest"}`}>{Number(p).toLocaleString("fr-FR")}</button>
              ))}
              <label className="sr-only" htmlFor="montant">Autre montant en FCFA</label>
              <input id="montant" inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value.replace(/\D/g, "").slice(0, 8))} placeholder="Autre montant" className="min-h-12 w-44 rounded-full border border-input bg-background px-5 text-sm outline-hidden focus:border-primary" />
            </div>
            <h2 className="mt-14 font-display text-4xl text-forest">2. Payez avec votre opérateur</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">Sur téléphone, le bouton ouvre le composeur avec le code prêt. Sur ordinateur, copiez le code et saisissez-le sur le téléphone qui porte la carte SIM. Vérifiez que le nom affiché correspond bien avant de valider.</p>
          </Reveal>
          <div className="mt-8 grid gap-6 md:grid-cols-2">{payments.map((op) => <Reveal key={op.short}><Operator op={op} amount={amount} /></Reveal>)}</div>
        </div>
      </section>
      <section className="bg-background py-16 md:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <h2 className="font-display text-4xl text-forest">3. Prévenez-nous (facultatif)</h2>
            <p className="mt-5 max-w-md leading-8 text-muted-foreground">Après votre paiement, indiquez le montant versé et le numéro utilisé pour que le secrétariat puisse vous remercier et vous adresser une confirmation.</p>
          </Reveal>
          <Reveal delay={0.1}><EngagementForm kind="donation" /></Reveal>
        </div>
      </section>
    </main>
  );
}
