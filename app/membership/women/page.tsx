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

export default function WomenMembership() {
  const features = [
    {
      icon: "👥",
      title: "Leadership Circles",
      desc: "Peer-led groups for strategic growth",
    },
    {
      icon: "📊",
      title: "Advancement Programs",
      desc: "Career acceleration and skill development",
    },
    {
      icon: "💰",
      title: "Investment Networks",
      desc: "Access to venture and equity opportunities",
    },
    {
      icon: "🎓",
      title: "Executive Coaching",
      desc: "Personalized mentorship from C-suite leaders",
    },
    {
      icon: "💎",
      title: "Wealth Building",
      desc: "Generational wealth and financial strategies",
    },
    {
      icon: "🌟",
      title: "Visibility Platform",
      desc: "Opportunities to lead and speak",
    },
  ];

  const testimonials = [
    {
      name: "Dr. Amelia Richardson",
      title: "Founder & CEO, Healthcare Solutions",
      quote:
        "This community didn't just accelerate my business—it transformed my confidence and ambitions.",
    },
    {
      name: "Sophia Patel",
      title: "Investment Director, Global Fund",
      quote:
        "The network of exceptional women here opened investment doors I had been seeking for years.",
    },
    {
      name: "Lisa Chen",
      title: "Executive Vice President",
      quote:
        "Finally, a space where I can be authentically ambitious and surrounded by women who get it.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-section relative min-h-96 h-[100vh] flex items-center justify-center pt-20">
        <div className="absolute inset-0 -z-10">
          <img
            src="/empowered-woman-silhouette-ocean.jpg"
            alt="Women membership"
            className="w-full h-full object-cover opacity-95"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 to-background" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 text-balance">
            Women's Fraternity
          </h1>
          <p className="text-xl text-foreground/70 mb-8">
            Excellence through empowerment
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
          Empowering Futures
        </h2>
        <p className="text-foreground/80 text-lg mb-8 leading-relaxed">
          Our women's program is dedicated to fostering professional excellence,
          strategic growth, and unbreakable networks. We believe in empowered
          women shaping empowered futures. Together, we create opportunities,
          build wealth, and expand what's possible.
        </p>

        <div className="bg-card border border-border rounded-lg p-8 mb-8">
          <h3 className="text-xl font-semibold text-accent mb-4">
            Exclusive Member Privileges
          </h3>
          <ul className="space-y-3">
            {[
              "Monthly leadership development circles facilitated by experienced executives",
              "Direct mentorship matching with women in your industry",
              "Quarterly strategic advancement workshops and masterclasses",
              "Access to exclusive venture capital and investment networks",
              "Annual women's leadership summit with 200+ accomplished members",
              "Private online community with 1000+ professionals worldwide",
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
          Six Pillars of Empowerment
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
              name: "Rising Leader",
              price: "Contact",
              desc: "For emerging professionals",
              benefits: [
                "Monthly mentorship calls",
                "Resource library access",
                "Networking events",
              ],
            },
            {
              name: "Executive Circle",
              price: "Contact",
              desc: "For established leaders",
              benefits: [
                "All Rising Leader benefits",
                "Strategy sessions",
                "Investment circle access",
              ],
              featured: true,
            },
            {
              name: "Founder's Circle",
              price: "Contact",
              desc: "Comprehensive impact experience",
              benefits: [
                "All Executive benefits",
                "Leadership forum participation",
                "Annual summit speaking slot",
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
          Join a Community of Extraordinary Women
        </h2>
        <p className="text-foreground/70 text-lg mb-8 max-w-2xl mx-auto">
          Connect with accomplished leaders who share your vision. Request
          membership and step into your next level of impact and influence.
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
