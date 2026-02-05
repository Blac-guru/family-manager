"use client";

import Link from "next/link";
import { ArrowRight, Globe, Users, Briefcase, Award } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Alumni() {
  const stats = [
    { label: "Active Members", value: "5,000+", icon: Users },
    { label: "Countries", value: "40+", icon: Globe },
    { label: "Industries", value: "20+", icon: Briefcase },
  ];

  const stories = [
    {
      name: "Victoria Santos",
      title: "Founder & CEO",
      company: "GreenTech Solutions",
      story:
        "The network and mentorship I received transformed my startup from an idea to a $50M valuation in 5 years.",
    },
    {
      name: "Rajesh Patel",
      title: "Executive Vice President",
      company: "Global Innovations Inc",
      story:
        "Alumni connections led to partnerships and business opportunities that accelerated my career trajectory significantly.",
    },
    {
      name: "Michelle Johnson",
      title: "Managing Director",
      company: "Strategic Ventures",
      story:
        "This community continues to be my greatest professional asset and personal growth investment.",
    },
  ];

  const chapters = [
    {
      region: "North America",
      cities: "New York, Los Angeles, Toronto",
      members: "1,200+",
    },
    { region: "Europe", cities: "London, Paris, Berlin", members: "800+" },
    {
      region: "Asia Pacific",
      cities: "Singapore, Hong Kong, Sydney",
      members: "1,100+",
    },
    {
      region: "Africa & Middle East",
      cities: "Johannesburg, Dubai, Lagos",
      members: "450+",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-section relative min-h-96 flex items-center justify-center pt-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/20 to-background" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 text-balance">
            Alumni Network
          </h1>
          <p className="text-xl text-foreground/70 mb-8">
            Lifelong connections and continued growth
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
          A Global Legacy
        </h2>
        <p className="text-foreground/80 text-lg mb-8 leading-relaxed">
          Our alumni network spans continents and industries, united by shared
          values and commitment to excellence. Members remain connected for
          life, supporting each other's growth and success. Together, we're
          building a legacy of impact that transcends generations.
        </p>
      </section>

      {/* Stats Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <Card
                key={i}
                className="text-center hover:border-accent transition-colors"
              >
                <CardContent className="pt-6">
                  <Icon className="w-8 h-8 text-accent mx-auto mb-4" />
                  <div className="text-5xl font-bold text-foreground mb-2">
                    {stat.value}
                  </div>
                  <div className="text-foreground/70">{stat.label}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
          Regional Chapters
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {chapters.map((chapter, i) => (
            <Card key={i} className="hover:border-accent transition-colors">
              <CardHeader>
                <CardTitle className="text-xl">{chapter.region}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-foreground/60 mb-1">
                      Key Cities
                    </p>
                    <p className="text-foreground font-semibold">
                      {chapter.cities}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-foreground/60 mb-1">
                      Active Members
                    </p>
                    <p className="text-accent font-bold text-lg">
                      {chapter.members}
                    </p>
                  </div>
                  <Link href="/login">
                    <Button
                      variant="outline"
                      className="w-full mt-4 bg-transparent"
                    >
                      Member Portal
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
          Member Success Stories
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {stories.map((story, i) => (
            <Card
              key={i}
              className="flex flex-col hover:border-accent transition-colors"
            >
              <CardHeader>
                <div className="mb-4">
                  <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mb-3">
                    <Award className="w-6 h-6 text-accent" />
                  </div>
                  <CardTitle className="text-lg">{story.name}</CardTitle>
                  <CardDescription>{story.title}</CardDescription>
                  <p className="text-sm text-accent mt-1">{story.company}</p>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-foreground/80 leading-relaxed italic">
                  "{story.story}"
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Engagement Opportunities */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
          Stay Engaged
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Networking Events",
              desc: "Monthly meetups, conferences, and exclusive gatherings",
            },
            {
              title: "Mentorship Circle",
              desc: "Give back by mentoring emerging members",
            },
            {
              title: "Online Community",
              desc: "24/7 access to member discussions and resources",
            },
            {
              title: "Job Board",
              desc: "Exclusive career opportunities from alumni companies",
            },
          ].map((item, i) => (
            <Card
              key={i}
              className="text-center hover:border-accent transition-colors"
            >
              <CardContent className="pt-6">
                <h3 className="font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-foreground/70">{item.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-4xl font-bold text-foreground mb-6">
          Reconnect & Make an Impact
        </h2>
        <p className="text-foreground/70 text-lg mb-8 max-w-2xl mx-auto">
          Whether you're looking to network, mentor, or explore new
          opportunities, the alumni community is here to support your journey.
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
