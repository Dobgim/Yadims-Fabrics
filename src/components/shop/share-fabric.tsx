"use client";

import * as React from "react";
import { Link2, Share2 } from "lucide-react";
import { toast } from "sonner";

import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/shared/whatsapp-icon";

const noopSubscribe = () => () => {};

/**
 * Lets a visitor pass a fabric on. Cloth is rarely chosen alone — it goes to
 * the tailor, the family group chat, the rest of the aso-ebi party — so every
 * share is a likely new customer arriving with a fabric already in mind.
 */
export function ShareFabric({ name, slug }: { name: string; slug: string }) {
  const url = `${siteConfig.url}/shop/${slug}`;
  const text = `Look at this fabric from ${siteConfig.shortName}: ${name}`;
  // navigator.share only exists in the browser (mostly on phones). The server
  // snapshot is `false`, so server and first client render agree.
  const canShare = React.useSyncExternalStore(
    noopSubscribe,
    () => typeof navigator.share === "function",
    () => false,
  );

  const nativeShare = async () => {
    try {
      await navigator.share({ title: name, text, url });
    } catch {
      // Dismissing the share sheet throws; nothing to report.
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Link copied — paste it anywhere to share this fabric.");
    } catch {
      toast.error("Could not copy the link on this device.");
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-xs uppercase tracking-[0.16em] text-muted-foreground">Share</span>
      <Button asChild variant="ghost" size="sm">
        <a
          href={`https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`}
          target="_blank"
          rel="noreferrer noopener"
        >
          <WhatsAppIcon /> WhatsApp
        </a>
      </Button>
      {canShare ? (
        <Button variant="ghost" size="sm" onClick={nativeShare}>
          <Share2 /> More
        </Button>
      ) : null}
      <Button variant="ghost" size="sm" onClick={copy}>
        <Link2 /> Copy link
      </Button>
    </div>
  );
}
