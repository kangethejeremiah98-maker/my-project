"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { Button } from "@/components/ui/button";
import { Cake, Disc3, ExternalLink, Gift } from "lucide-react";

const projects = [
  {
    title: "Blue modern birthday party invitation",
    description: "An invitation to a birthday party.",
    image: "/1.png",
    link: "https://canva.link/mvknmhhd7jzbpzi",
    icon: Cake,
  },
  {
    title: "Black and white modern splash grunge rock music album cover",
    description: "A music cover album.",
    image: "/3.png",
    link: "https://canva.link/kmnculdgqcbe95n",
    icon: Disc3,
  },
  {
    title: "Green and white watercolor simple happy birthday card",
    description: "An invitation to a birthday party.",
    image: "/5.png",
    link: "https://canva.link/ovtqgrz59kkws2c",
    icon: Gift,
  },
];

export default function ProjectsSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="mx-auto w-full max-w-7xl px-6 py-20"
    >
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">My Projects</h2>
        <p className="mt-2 text-sm text-muted-foreground sm:text-base">
          A few recent designs and creative works I built.
        </p>
      </div>

      <BentoGrid>
        {projects.map((project, index) => {
          const Icon = project.icon;

          return (
            <BentoGridItem
              key={project.title}
              className={index === 2 ? "md:col-span-2" : ""}
              icon={<Icon className="h-4 w-4 text-neutral-500 dark:text-neutral-300" />}
              title={project.title}
              header={
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                  aria-label={`Open ${project.title}`}
                >
                  <div className="relative h-44 w-full overflow-hidden rounded-lg border border-border/50 bg-muted/40">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                </a>
              }
              description={
                <div className="space-y-3">
                  <p>{project.description}</p>
                  <Button asChild variant="outline" size="sm">
                    <a href={project.link} target="_blank" rel="noopener noreferrer">
                      View Project
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </div>
              }
            />
          );
        })}
      </BentoGrid>
    </motion.section>
  );
}
