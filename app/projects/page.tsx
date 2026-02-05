"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import type { StaticImageData } from "next/image";
import Link from "next/link";

import IT1 from "../assets/IT workspace/IT-1.jpg";
import IT2 from "../assets/IT workspace/IT-2.jpg";
import IT3 from "../assets/IT workspace/IT-3.jpg";
import IT4 from "../assets/IT workspace/IT-4.jpg";
import IT5 from "../assets/IT workspace/IT-5.jpg";

import Child1 from "../assets/Children Reception Center/children-1.jpg";
import Child2 from "../assets/Children Reception Center/children-2.jpg";
import Child3 from "../assets/Children Reception Center/children-3.jpg";
import Child4 from "../assets/Children Reception Center/children-4.jpg";

import Reception1 from "../assets/main reception center/carpentry.jpg";
import Reception2 from "../assets/main reception center/driving.jpg";
import Reception3 from "../assets/main reception center/admin.jpg";
import Reception4 from "../assets/main reception center/ict.jpg";
import Reception5 from "../assets/main reception center/tailoring.jpg";

import Martial1 from "../assets/Martial Arts Academy/martial-1.jpg";
import Martial2 from "../assets/Martial Arts Academy/martial-2.jpg";
import Martial3 from "../assets/Martial Arts Academy/martial-3.jpg";
import Martial4 from "../assets/Martial Arts Academy/martial-4.jpg";

type Project = {
  id: string;
  title: string;
  description: string;
  images: StaticImageData[];
};

const projects: Project[] = [
  {
    id: "it-workspace",
    title: "Digital Skills Center",
    description:
      "A family-supported learning space that equips members with essential digital skills, career readiness, and practical technology training.",
    images: [IT1, IT2, IT3, IT4, IT5],
  },
  {
    id: "children-reception",
    title: "Youth Development Hub",
    description:
      "A safe, nurturing environment focused on children’s growth, mentorship, and educational support across family branches.",
    images: [Child1, Child2, Child3, Child4],
  },
  {
    id: "main-reception",
    title: "Skills & Trade Center",
    description:
      "Hands-on training for practical skills like carpentry, driving, ICT, and tailoring to strengthen family livelihoods.",
    images: [Reception1, Reception2, Reception3, Reception4, Reception5],
  },
  {
    id: "martial-arts",
    title: "Wellness & Discipline Academy",
    description:
      "Programs that promote physical health, discipline, and confidence for youth and adults alike.",
    images: [Martial1, Martial2, Martial3, Martial4],
  },
];

function SlidingImageCard({ images }: { images: StaticImageData[] }) {
  const safeImages = useMemo(() => images.filter(Boolean), [images]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (safeImages.length <= 1) return undefined;
    const id = setInterval(
      () => setIndex((i) => (i + 1) % safeImages.length),
      4500,
    );
    return () => clearInterval(id);
  }, [safeImages.length]);

  const current = safeImages[index % safeImages.length];

  return (
    <div className="relative h-full w-full overflow-hidden rounded-lg shadow-2xl">
      <motion.img
        key={current?.src ?? index}
        src={typeof current === "string" ? current : current?.src}
        alt="Project visual"
        className="absolute inset-0 h-full w-full object-cover"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "-100%" }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const isEven = index % 2 === 0;

  // Slide from right when scrolling down (even), from left when odd
  const x = useTransform(
    scrollYProgress,
    [0, 0.3, 0.7, 1],
    isEven ? [120, 0, 0, -120] : [-120, 0, 0, 120],
  );

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <motion.div
      ref={cardRef}
      style={{ x, opacity }}
      className="mb-24 last:mb-0"
    >
      <div
        className={`mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 lg:grid-cols-2 lg:gap-12 lg:px-8 ${
          isEven ? "" : "lg:grid-flow-dense"
        }`}
      >
        {/* Image */}
        <div
          className={`relative h-[400px] md:h-[500px] lg:h-[600px] ${
            isEven ? "" : "lg:col-start-2"
          }`}
        >
          <SlidingImageCard images={project.images} />
        </div>

        {/* Content */}
        <div
          className={`flex flex-col justify-center ${
            isEven ? "" : "lg:col-start-1 lg:row-start-1"
          }`}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              {project.title}
            </h2>
            <p className="mb-8 text-lg leading-relaxed text-foreground/70">
              {project.description}
            </p>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-lg border border-accent bg-accent px-6 py-3 font-semibold text-accent-foreground shadow-lg transition-all hover:scale-[1.02] hover:opacity-90"
            >
              View in Portal →
            </Link>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProjectsPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section className="relative overflow-hidden text-white">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1B2B]/90 via-[#14263A]/75 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1B2B]/60 via-transparent to-[#0B1B2B]" />
          <img
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1600"
            alt="Family initiative"
            className="h-full w-full object-cover opacity-70"
          />
        </div>

        <div className="mx-auto flex min-h-[70vh] max-w-6xl flex-col items-center justify-center px-6 py-24 text-center">
          <motion.p
            className="text-xs font-semibold uppercase tracking-[0.35em] text-[#F5C58A]"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            Our Impact
          </motion.p>
          <motion.h1
            className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            Family Initiatives that grow legacy and opportunity.
          </motion.h1>
          <motion.p
            className="mt-6 max-w-3xl text-base text-white/80 sm:text-lg"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ duration: 0.9, delay: 0.05, ease: "easeOut" }}
          >
            We build stability through education, skills development, and
            community support—each program reflects our commitment to long-term
            family growth.
          </motion.p>
          <motion.div
            className="mt-10 flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          >
            <Link
              href="/login"
              className="rounded-full bg-[#F5C58A] px-6 py-3 text-sm font-semibold text-[#0B1B2B] shadow-lg shadow-[#F5C58A]/30 transition-transform hover:scale-[1.02]"
            >
              View in Portal
            </Link>
            <Link
              href="/about"
              className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Our Story
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="relative py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-4xl font-semibold text-foreground">
              Programs we steward
            </h2>
            <p className="mt-3 text-foreground/60">
              Each initiative strengthens our family through shared investment
              and long-term care.
            </p>
          </motion.div>
        </div>

        <div className="mt-14">
          {projects.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0 -z-10">
          <img
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1600"
            alt="Family gathering"
            className="h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/70 to-background" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mx-auto max-w-4xl px-6 text-center lg:px-8"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.35em] text-[#8B5A2B]">
            Join the impact
          </span>
          <h2 className="mt-4 text-3xl font-semibold text-foreground md:text-4xl">
            Support Family Initiatives
          </h2>
          <p className="mt-4 text-lg text-foreground/70">
            Contribute updates, volunteer, and help keep programs running for
            every branch.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/login"
              className="inline-block rounded-full bg-[#F5C58A] px-10 py-3 font-semibold text-[#0B1B2B] shadow-lg shadow-[#F5C58A]/30 transition-transform hover:scale-[1.02]"
            >
              Go to Member Portal
            </Link>
            <Link
              href="/about"
              className="inline-block rounded-full border border-foreground/20 px-6 py-3 font-semibold text-foreground transition-colors hover:bg-foreground/5"
            >
              Learn More
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
