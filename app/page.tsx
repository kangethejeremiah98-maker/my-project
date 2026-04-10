"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";
import { ContainerTextFlip } from "@/components/ui/container-text-flip";
import { Spotlight } from "@/components/ui/spotlight";
import ProjectsSection from "@/components/ProjectsSection";

/* ─── Inline brand SVGs (lucide-react v1 dropped brand icons) ─────── */
function GithubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

/* ─── reusable inline motion prop helpers ─────────────────────────── */
function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 32 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" as const, delay },
  };
}

function fadeIn(delay = 0) {
  return {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.8, ease: "easeOut" as const, delay },
  };
}

/* ─── Social icon link ───────────────────────────────────────────────── */
function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background/60 text-muted-foreground transition-all duration-200 hover:border-primary/40 hover:bg-primary/10 hover:text-foreground hover:scale-110"
    >
      {children}
    </a>
  );
}

/* ─── Avatar placeholder ─────────────────────────────────────────────── */
function AvatarPlaceholder() {
  return (
    <div className="relative flex items-center justify-center">
      {/* Glow ring behind avatar */}
      <div className="absolute inset-0 rounded-full avatar-glow opacity-70" />

      {/* Outer ring */}
      <div className="rounded-full ring-2 ring-primary/20 p-[3px] bg-gradient-to-br from-violet-500/30 via-blue-500/20 to-cyan-500/30">
        {/* Avatar circle */}
        <div
          className="relative flex h-[314px] w-[314px] items-center justify-center rounded-full overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, hsl(270 50% 15%), hsl(230 50% 12%), hsl(200 50% 12%))",
          }}
        >
          <Image
            src="/profile.jpg"
            alt="Jeremiah profile photo"
            fill
            sizes="314px"
            className="object-contain"
            priority
          />
          {/* Subtle radial highlight */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/5 to-transparent" />
        </div>
      </div>

      {/* Floating badge: "open to work" chip */}
      <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-green-500/30 bg-background px-4 py-1.5 text-xs font-medium text-green-500 shadow-lg">
        💼 Open to opportunities
      </div>
    </div>
  );
}

/* ─── Page ───────────────────────────────────────────────────────────── */
export default function Home() {
  return (
    <>
      <section className="relative min-h-screen flex items-center overflow-hidden hero-grid">
        {/* Spotlight effect */}
        <Spotlight
          className="-top-40 left-0 md:-top-20 md:left-60"
          fill="white"
        />

        {/* Subtle radial gradient overlay */}
        <div className="pointer-events-none absolute inset-0 bg-background [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-28 lg:py-0">
          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">

          {/* ── LEFT COLUMN ─────────────────────────────────────── */}
          <div className="flex flex-col gap-6">

            {/* Badge */}
            <motion.div {...fadeUp(0)}>
              <Badge variant="success" className="w-fit gap-2 px-3 py-1.5 text-sm">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
                </span>
                Available for work
              </Badge>
            </motion.div>

            {/* Heading */}
            <motion.div {...fadeUp(0.15)}>
              <h1 className="text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl xl:text-7xl">
                Hi, I&apos;m{" "}
                <span className="gradient-text">jeremiah</span>
              </h1>
            </motion.div>

            {/* ContainerTextFlip skills line */}
            <motion.div
              {...fadeUp(0.3)}
              className="flex items-center gap-2 text-xl font-medium flex-wrap"
            >
              <span className="text-muted-foreground">I know</span>
              <ContainerTextFlip
                words={[
                  "Networking",
                  "Web Development",
                  "Linux",
                  "Design",
                  "CCTV",
                  "Next.js",
                ]}
                className="text-xl md:!text-2xl pt-1.5 pb-2"
              />
            </motion.div>

            {/* Bio */}
            <motion.p
              {...fadeUp(0.45)}
              className="max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              I&apos;m a passionate developer and network engineer who loves
              building beautiful, functional experiences for the web. When I&apos;m
              not configuring networks or setting up Linux servers, you&apos;ll find
              me crafting sleek interfaces with Next.js and modern design tools.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              {...fadeUp(0.55)}
              className="flex flex-wrap gap-4"
            >
              <Button
                asChild
                size="lg"
                className="rounded-full px-7 font-semibold shadow-lg shadow-primary/20 transition-transform hover:scale-105"
              >
                <Link href="/projects">View My Work</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-full px-7 font-semibold transition-transform hover:scale-105"
              >
                <Link href="/contact">Contact Me</Link>
              </Button>
            </motion.div>

            {/* Social icons */}
            <motion.div
              {...fadeUp(0.65)}
              className="flex items-center gap-3"
            >
              <SocialLink href="#" label="GitHub">
                <GithubIcon size={18} />
              </SocialLink>
              <SocialLink href="#" label="LinkedIn">
                <LinkedinIcon size={18} />
              </SocialLink>
              <SocialLink href="#" label="X (Twitter)">
                <X size={18} />
              </SocialLink>
            </motion.div>
          </div>

            {/* ── RIGHT COLUMN ────────────────────────────────────── */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="relative w-full max-w-[550px] aspect-square mx-auto order-1 lg:order-2"
            >
              {/* Subtle glow behind image */}
              <div className="absolute inset-0 bg-primary/10 rounded-2xl blur-3xl -z-10 scale-95" />

              {/* Online badge */}
              <div className="absolute top-4 right-4 z-10">
                <Badge className="bg-background/80 backdrop-blur-sm border border-border/40 flex items-center gap-1.5 px-2 py-1">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  <span className="text-xs font-medium">Online</span>
                </Badge>
              </div>

              <Image
                src="/profile.jpg"
                alt="Profile Photo"
                fill
                priority
                className="object-cover object-top rounded-2xl shadow-2xl border border-border/40
               hover:scale-[1.02] transition-transform duration-500"
              />
            </motion.div>

          </div>
        </div>
      </section>

      <ProjectsSection />
    </>
  );
}
