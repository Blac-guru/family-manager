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

export default function MenMembership() {
  const features = [
    {
      icon: "🎯",
      title: "Executive Mentorship",
      desc: "One-on-one guidance from industry leaders",
    },
    {
      icon: "🤝",
      title: "Strategic Network",
      desc: "Access to 500+ vetted business leaders",
    },
    {
      icon: "💼",
      title: "Investment Opportunities",
      desc: "Exclusive deals and investment circles",
    },
    {
      icon: "📈",
      title: "Leadership Programs",
      desc: "Advanced development workshops quarterly",
    },
    {
      icon: "🏆",
      title: "Legacy Building",
      desc: "Frameworks for generational wealth",
    },
    {
      icon: "🌍",
      title: "Global Access",
      desc: "International member network benefits",
    },
  ];

  const testimonials = [
    {
      name: "Marcus Thompson",
      title: "CEO, Tech Innovations",
      quote:
        "The mentorship I received transformed my business strategy and opened doors I didn't know existed.",
    },
    {
      name: "David Chen",
      title: "Investment Manager",
      quote:
        "Being part of this brotherhood elevated my network and led to million-dollar partnerships.",
    },
    {
      name: "James Williams",
      title: "Executive Coach",
      quote:
        "The depth of conversations and caliber of men here is unmatched in any organization I've been part of.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-section relative min-h-96 h-[100vh] flex items-center justify-center pt-20">
        <div className="absolute inset-0 -z-10">
          <img
            src="/powerful-silhouette-leadership.jpg"
            alt="Men membership"
            className="w-full h-full object-cover opacity-95"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 to-background" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 text-balance">
            Men's Fraternity
          </h1>
          <p className="text-xl text-foreground/70 mb-8">
            Leadership through depth and integrity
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
          Building Stronger Leaders
        </h2>
        <p className="text-foreground/80 text-lg mb-8 leading-relaxed">
          Our men's program focuses on developing leaders of substance. Through
          mentorship, strategic networks, and commitment to excellence, members
          build careers and legacies that matter. We believe that depth of
          character and integrity are the foundations of lasting success.
        </p>

        <div className="bg-card border border-border rounded-lg p-8 mb-8">
          <h3 className="text-xl font-semibold text-accent mb-4">
            What Members Receive
          </h3>
          <ul className="space-y-3">
            {[
              "Quarterly leadership development workshops",
              "Direct access to executive mentors in your field",
              "Invitation to exclusive networking events worldwide",
              "Investment opportunities and deal flow",
              "Private community platform for member discussions",
              "Annual strategy retreat with peer leaders",
            ].map((benefit, i) => (
              <li key={i} className="flex gap-3 items-start">
                <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                <span className="text-foreground/80">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
          Six Pillars of Excellence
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

      {/* Membership Tiers */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
          Membership Pathways
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              name: "Associate",
              price: "Contact",
              desc: "Perfect for emerging leaders",
              benefits: [
                "Monthly virtual meetups",
                "Access to online resources",
                "Member directory",
              ],
            },
            {
              name: "Fellow",
              price: "Contact",
              desc: "For established executives",
              benefits: [
                "All Associate benefits",
                "Quarterly in-person events",
                "1:1 mentorship matching",
              ],
              featured: true,
            },
            {
              name: "Founder",
              price: "Contact",
              desc: "Comprehensive leadership experience",
              benefits: [
                "All Fellow benefits",
                "Annual retreat access",
                "Investment circle participation",
              ],
            },
          ].map((tier, i) => (
            <Card
              key={i}
              className={`flex flex-col transition-all ${
                tier.featured
                  ? "border-accent border-2 lg:scale-105"
                  : "border-border"
              }`}
            >
              <CardHeader>
                {tier.featured && (
                  <div className="mb-2 inline-block bg-accent text-accent-foreground text-xs font-semibold px-3 py-1 rounded-full w-fit">
                    Most Popular
                  </div>
                )}
                <CardTitle className="text-2xl">{tier.name}</CardTitle>
                <CardDescription>{tier.desc}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-3xl font-bold text-accent mb-6">
                  {tier.price}
                </p>
                <ul className="space-y-2">
                  {tier.benefits.map((benefit, j) => (
                    <li key={j} className="flex gap-2 text-foreground/80">
                      <span className="text-accent">✓</span> {benefit}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <div className="px-6 pb-6">
                <Link href="/login" className="w-full block">
                  <Button
                    variant={tier.featured ? "default" : "outline"}
                    className="w-full"
                  >
                    Member Portal
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
          Member Testimonials
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <Card key={i} className="border-border">
              <CardContent className="pt-6">
                <p className="text-foreground/80 mb-6 italic">
                  "{testimonial.quote}"
                </p>
                <div>
                  <p className="font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-foreground/60">
                    {testimonial.title}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-4xl font-bold text-foreground mb-6">
          Ready to Join a Brotherhood of Excellence?
        </h2>
        <p className="text-foreground/70 text-lg mb-8 max-w-2xl mx-auto">
          Connect with leaders who share your values. Request membership today
          and begin your journey to deeper impact and lasting legacy.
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
