import Link from "next/link";
import { ArrowRight, Handshake, Search, Truck } from "lucide-react";

import { siteConfig } from "@/config/site";
import { whatsappLink } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { WhatsAppIcon } from "@/components/shared/whatsapp-icon";

/**
 * There is no cart or checkout, which is exactly what makes a first-time
 * visitor hesitate: "how do I actually buy this?" Four plain steps answer
 * that before the question becomes a reason to leave.
 */
const steps = [
  {
    icon: Search,
    title: "Choose your fabric",
    body: "Browse the shop online, save the ones you like, or come and handle the cloth at Tam-Tam.",
  },
  {
    icon: WhatsAppIcon,
    title: "Message us on WhatsApp",
    body: "Tap “Enquire” on any fabric. The message is written for you, with name, colour and length included.",
  },
  {
    icon: Handshake,
    title: "Agree the price",
    body: "We reply with the price and availability, usually the same day. Pre-orders are reserved with a deposit.",
  },
  {
    icon: Truck,
    title: "Collect or receive it",
    body: "Pick it up from the shop, or have it delivered, same day anywhere in Yaoundé.",
  },
] as const;

export function HowToOrder() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Simple as a message"
          title="How to order"
          description="No accounts, no checkout, no card details. Just a conversation with the people who cut the cloth."
          className="mb-16"
        />

        <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* The thread that joins the steps on wide screens */}
          <span
            className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-px bg-gradient-to-r from-gold-400/0 via-gold-400/60 to-gold-400/0 lg:block"
            aria-hidden
          />
          {steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 0.1} className="relative flex flex-col items-center text-center">
              <span className="relative grid h-16 w-16 place-items-center rounded-full border border-gold-400/40 bg-card text-brand-600 shadow-soft">
                <step.icon className="h-6 w-6" aria-hidden />
                <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-gold-400 text-xs font-semibold text-brand-900">
                  {i + 1}
                </span>
              </span>
              <h3 className="mt-6 font-display text-xl">{step.title}</h3>
              <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-muted-foreground">{step.body}</p>
            </Reveal>
          ))}
        </ol>

        <div className="mt-14 flex flex-wrap items-center justify-center gap-4">
          <Button asChild variant="luxe" size="lg">
            <a
              href={whatsappLink(
                siteConfig.contact.whatsapp,
                `Hello ${siteConfig.shortName}, I would like to order some fabric.`,
              )}
              target="_blank"
              rel="noreferrer noopener"
            >
              <WhatsAppIcon /> Start on WhatsApp
            </a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/shop">
              Browse fabrics <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
