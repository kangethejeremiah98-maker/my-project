"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckSquare2, Mail, MapPin } from "lucide-react";
import { ContainerTextFlip } from "@/components/ui/container-text-flip";
import { Spotlight } from "@/components/ui/spotlight";
import ProjectsSection from "@/components/ProjectsSection";

/* ─── reusable inline motion prop helpers ─────────────────────────── */
function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 32 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" as const, delay },
  };
}

/* ─── Social button link ─────────────────────────────────────────────── */
function SocialLink({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      className="flex min-w-[104px] items-center justify-center rounded-xl border border-border/60 bg-background/60 px-6 py-3 text-base font-medium text-foreground transition-all duration-200 hover:border-primary/40 hover:bg-primary/10"
    >
      {label}
    </a>
  );
}

function ContactMetaItem({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-2 text-sm text-muted-foreground">
      <span className="text-foreground">{icon}</span>
      <span>{children}</span>
    </div>
  );
}

/* ─── Avatar placeholder ─────────────────────────────────────────────── */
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
              className="space-y-5"
            >
              <div className="flex flex-wrap gap-3">
                <SocialLink href="https://github.com/piusgko" label="GitHub" />
                <SocialLink href="#" label="LinkedIn" />
                <SocialLink href="#" label="Twitter" />
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border/40 pt-4">
                <ContactMetaItem icon={<Mail className="h-4 w-4" />}>
                  <a
                    href="mailto:piusgko@gmail.com"
                    className="transition-colors hover:text-foreground"
                  >
                    piusgko@gmail.com
                  </a>
                </ContactMetaItem>

                <ContactMetaItem icon={<MapPin className="h-4 w-4 text-red-400" />}>
                  Mombasa, KE (Remote)
                </ContactMetaItem>

                <ContactMetaItem icon={<CheckSquare2 className="h-4 w-4 text-green-500" />}>
                  open
                </ContactMetaItem>
              </div>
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
