"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, Users, Zap, Trophy } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Education() {
  const programs = [
    {
      icon: Trophy,
      title: "Executive Mastery",
      tagline: "Advanced Leadership Training",
      desc: "Transform into a visionary leader with strategic thinking, decision-making excellence, and organizational impact.",
      features: [
        "12-month comprehensive curriculum",
        "Monthly masterclasses with C-suite executives",
        "One-on-one executive coaching",
        "Strategic case study analysis",
      ],
      duration: "12 months",
      level: "Advanced",
    },
    {
      icon: Users,
      title: "Strategic Networks",
      tagline: "Professional Network Building",
      desc: "Build unbreakable networks that accelerate your career and expand opportunities across industries.",
      features: [
        "Curated peer groups",
        "Monthly networking events",
        "Industry-specific circles",
        "Partnership opportunities",
      ],
      duration: "Ongoing",
      level: "Intermediate",
    },
    {
      icon: BookOpen,
      title: "Academic Pathways",
      tagline: "Educational Excellence & Career Development",
      desc: "Guide students through academic success while building critical thinking, character, and career readiness.",
      features: [
        "College preparation workshops",
        "Career exploration programs",
        "Scholarship guidance",
        "Professional internships",
      ],
      duration: "K-12 & Beyond",
      level: "All Ages",
    },
    {
      icon: Zap,
      title: "Innovation Labs",
      tagline: "Turn Ideas into Impact",
      desc: "Collaborate with innovators to develop solutions, launch ventures, and create measurable impact in your community.",
      features: [
        "Ideation workshops",
        "Startup mentorship",
        "Resource access",
        "Demo day & investor connections",
      ],
      duration: "3-6 months",
      level: "All Levels",
    },
  ];

  const resources = [
    {
      title: "Resource Library",
      icon: "📚",
      desc: "Access thousands of learning materials, templates, and guides",
    },
    {
      title: "Expert Directory",
      icon: "👥",
      desc: "Connect with accomplished mentors and subject matter experts",
    },
    {
      title: "Community Forum",
      icon: "💬",
      desc: "Engage in peer-to-peer learning and knowledge sharing",
    },
    {
      title: "Continuing Education",
      icon: "🎓",
      desc: "Stay current with micro-credentials and certifications",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-section relative min-h-96 flex items-center justify-center pt-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/20 to-background" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 text-balance">
            Education & Growth
          </h1>
          <p className="text-xl text-foreground/70 mb-8">
            Knowledge as a pathway to empowerment
          </p>
          <Link href="/login">
            <Button className="bg-accent text-accent-foreground hover:opacity-90">
              Member Portal <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Overview */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-foreground mb-6">
          Our Learning Approach
        </h2>
        <p className="text-foreground/80 text-lg leading-relaxed mb-4">
          Deep Sea Brotherhood offers comprehensive educational programs
          designed to transform how people think, lead, and contribute to
          society. Our curriculum combines rigorous academic content with
          practical experience and mentorship from accomplished professionals.
        </p>
        <p className="text-foreground/80 text-lg leading-relaxed">
          Whether you're an emerging professional seeking to accelerate your
          career or a parent investing in your child's future, we have programs
          designed for every stage of growth.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
          Learning Programs
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {programs.map((program, i) => {
            const Icon = program.icon;
            return (
              <Card
                key={i}
                className="flex flex-col hover:border-accent transition-colors"
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-4">
                    <Icon className="w-8 h-8 text-accent flex-shrink-0" />
                    <div className="flex gap-2">
                      <span className="text-xs bg-accent/10 text-accent px-2 py-1 rounded">
                        {program.duration}
                      </span>
                      <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                        {program.level}
                      </span>
                    </div>
                  </div>
                  <CardTitle className="text-2xl">{program.title}</CardTitle>
                  <CardDescription className="text-accent font-semibold mt-1">
                    {program.tagline}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col">
                  <p className="text-foreground/80 mb-6">{program.desc}</p>
                  <div className="mb-6 flex-grow">
                    <h4 className="text-sm font-semibold text-foreground mb-3">
                      What's Included
                    </h4>
                    <ul className="space-y-2">
                      {program.features.map((feature, j) => (
                        <li
                          key={j}
                          className="flex gap-2 text-sm text-foreground/70"
                        >
                          <span className="text-accent">✓</span> {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link href="/login" className="mt-auto">
                    <Button variant="outline" className="w-full bg-transparent">
                      View in Portal <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Additional Resources */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
          Additional Resources
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {resources.map((resource, i) => (
            <Card
              key={i}
              className="text-center hover:border-accent transition-colors"
            >
              <CardContent className="pt-6">
                <div className="text-4xl mb-4">{resource.icon}</div>
                <h3 className="font-semibold text-foreground mb-2">
                  {resource.title}
                </h3>
                <p className="text-sm text-foreground/70">{resource.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-4xl font-bold text-foreground mb-6">
          Ready to Accelerate Your Growth?
        </h2>
        <p className="text-foreground/70 text-lg mb-8 max-w-2xl mx-auto">
          Choose the program that aligns with your aspirations and begin your
          transformation today.
        </p>
        <Link href="/login">
          <Button className="bg-accent text-accent-foreground hover:opacity-90 px-8 py-3 text-lg">
            Go to Member Portal <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </Link>
      </section>
    </div>
  );
}
