"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ChildrenMembership() {
  const features = [
    {
      icon: "👨‍👩‍👧",
      title: "Parental Guidance",
      desc: "Expert mentorship framework for parents",
    },
    {
      icon: "📚",
      title: "Academic Excellence",
      desc: "Structured pathways for learning success",
    },
    {
      icon: "🏕️",
      title: "Leadership Camps",
      desc: "Annual immersive development experiences",
    },
    {
      icon: "💪",
      title: "Character Building",
      desc: "Values-based development programs",
    },
    {
      icon: "🎯",
      title: "Life Coaching",
      desc: "One-on-one mentorship for teens",
    },
    {
      icon: "🌱",
      title: "Growth Tracking",
      desc: "Structured progress monitoring and guidance",
    },
  ];

  const ageGroups = [
    {
      age: "Ages 8-11",
      title: "Foundation Stage",
      focus: "Character & Curiosity",
      activities: [
        "Leadership fundamentals",
        "Academic enrichment",
        "Community service projects",
      ],
    },
    {
      age: "Ages 12-14",
      title: "Development Stage",
      focus: "Skills & Confidence",
      activities: [
        "Leadership workshops",
        "Peer mentorship",
        "Skill-building programs",
      ],
    },
    {
      age: "Ages 15-18",
      title: "Preparation Stage",
      focus: "Excellence & Purpose",
      activities: [
        "Advanced mentorship",
        "College/career planning",
        "Leadership projects",
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-section relative min-h-96 h-[100vh] flex items-center justify-center pt-20">
        <div className="absolute inset-0 -z-10">
          <img
            src="/children.jpg"
            alt="Children membership"
            className="w-full h-full object-cover opacity-95"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 to-background" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 text-balance">
            Children's Program
          </h1>
          <p className="text-xl text-foreground/70 mb-8">
            Shaping tomorrow's leaders today
          </p>
          <Link href="/login">
            <Button className="bg-accent text-accent-foreground hover:opacity-90">
              Member Portal <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Overview Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-foreground mb-6">
          Guided Learning & Development
        </h2>
        <p className="text-foreground/80 text-lg mb-8 leading-relaxed">
          Our children's program provides structured guidance and mentorship
          through parental involvement, fostering intellectual curiosity,
          character development, and academic excellence. We work with families
          to build strong foundations for lifelong success and meaningful
          impact.
        </p>

        <div className="bg-card border border-border rounded-lg p-8 mb-8">
          <h3 className="text-xl font-semibold text-accent mb-4">
            Program Highlights
          </h3>
          <ul className="space-y-3">
            {[
              "Age-appropriate development frameworks tailored to each child's stage",
              "Monthly parental guidance workshops and resources",
              "Quarterly group activities and leadership experiences",
              "Annual summer leadership camp (week-long immersion)",
              "One-on-one mentor matching with accomplished professionals",
              "Academic support and enrichment programs",
            ].map((benefit, i) => (
              <li key={i} className="flex gap-3 items-start">
                <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                <span className="text-foreground/80">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Age Groups */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
          Developmental Pathways
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {ageGroups.map((group, i) => (
            <Card key={i} className="hover:border-accent transition-colors">
              <CardHeader>
                <div className="inline-block bg-accent/10 text-accent px-3 py-1 rounded text-xs font-semibold mb-3">
                  {group.age}
                </div>
                <CardTitle className="text-lg">{group.title}</CardTitle>
                <CardDescription>{group.focus}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {group.activities.map((activity, j) => (
                    <li
                      key={j}
                      className="flex gap-2 text-foreground/80 text-sm"
                    >
                      <span className="text-accent mt-1">→</span> {activity}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Core Pillars */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
          Six Pillars of Development
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <Card key={i} className="hover:border-accent transition-colors">
              <CardHeader>
                <div className="text-4xl mb-2">{feature.icon}</div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground/70">{feature.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* What Parents Receive */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
          Parent Support System
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-semibold text-accent mb-4">
              Parent Resources
            </h3>
            <ul className="space-y-3">
              {[
                "Monthly parenting workshops on mentorship",
                "Access to expert advisors and counselors",
                "Community of like-minded parents",
                "Child progress reports and feedback",
                "College and career guidance support",
              ].map((item, i) => (
                <li key={i} className="flex gap-3">
                  <span className="text-accent font-bold">✓</span>
                  <span className="text-foreground/80">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-accent mb-4">
              Child Experience
            </h3>
            <ul className="space-y-3">
              {[
                "Mentorship from accomplished professionals",
                "Leadership and character development",
                "Peer group with shared values",
                "Safe space for growth and exploration",
                "Real-world experience and exposure",
              ].map((item, i) => (
                <li key={i} className="flex gap-3">
                  <span className="text-accent font-bold">✓</span>
                  <span className="text-foreground/80">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-4xl font-bold text-foreground mb-6">
          Give Your Child the Gift of Mentorship
        </h2>
        <p className="text-foreground/70 text-lg mb-8 max-w-2xl mx-auto">
          Join a community of families committed to raising the next generation
          of thoughtful, capable leaders. Let's build their future together.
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
