"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ExternalLink, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function AdStudioFrame() {
  const htmlSrc = "/ad-studio-en.html";

  return (
    <div className="min-h-screen bg-[#07090e] text-foreground flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#1d2434] bg-[#07090e]/95 backdrop-blur-md px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/pr-studio"
            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground font-semibold px-2 py-1.5 rounded-lg hover:bg-muted/30 transition shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">PR Studio</span>
          </Link>

          <div className="h-4 w-px bg-[#1f2738] hidden sm:block" />

          <div className="flex items-center gap-2 min-w-0">
            <div className="w-7 h-7 rounded-lg overflow-hidden border border-primary/30 shrink-0">
              <Image
                src="/logo.png"
                alt="LaunchPad AI"
                width={28}
                height={28}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-bold text-sm tracking-tight text-white truncate">
              LaunchPad Video Ad Bot
            </span>
            <Badge className="bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold px-1.5 py-0.5 shrink-0">
              🇺🇸 EN / US
            </Badge>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a href={htmlSrc} target="_blank" rel="noopener noreferrer">
            <Button size="sm" variant="outline" className="text-xs border-[#2a354f] bg-[#111622] hover:bg-[#1a2235] cursor-pointer">
              <ExternalLink className="w-3.5 h-3.5 mr-1.5 text-emerald-400" />
              <span className="hidden md:inline">Open HTML</span>
              <span className="md:hidden">HTML</span>
            </Button>
          </a>
          <Link href="/dashboard">
            <Button size="sm" variant="outline" className="text-xs border-[#2a354f] bg-[#111622] hover:bg-[#1a2235] cursor-pointer hidden sm:inline-flex">
              <Sparkles className="w-3.5 h-3.5 mr-1 text-primary" />
              <span>Dashboard</span>
            </Button>
          </Link>
        </div>
      </header>

      {/* Embedded Standalone Studio */}
      <main className="flex-1 w-full flex flex-col">
        <iframe
          src={htmlSrc}
          title="LaunchPad AI — EN Video Ad Studio"
          className="w-full flex-1 border-0 min-h-[calc(100vh-3.5rem)] bg-[#07090e]"
          allow="autoplay; clipboard-write"
        />
      </main>
    </div>
  );
}
