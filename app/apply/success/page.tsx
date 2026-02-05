import Link from "next/link"
import { Check, Mail, Calendar, Users } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function Success() {
  return (
    <div className="min-h-screen pt-20 pb-20">
      {/* Hero Section */}
      <section className="relative min-h-80 flex items-center justify-center mb-12">
        <div className="absolute inset-0 -z-10">
          <img src="/connection-network-light.jpg" alt="Success" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 to-background" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-block p-4 bg-accent/10 rounded-full mb-6">
            <Check size={48} className="text-accent" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 text-balance">Application Received!</h1>
          <p className="text-xl text-foreground/70">Thank you for your interest in joining us</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="border-accent mb-8">
          <CardHeader>
            <CardTitle className="text-2xl">Next Steps</CardTitle>
            <CardDescription>Here's what happens now</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-8 w-8 rounded-full bg-accent/10 text-accent font-bold text-sm">
                  1
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Application Review</h3>
                <p className="text-foreground/70 text-sm">
                  Our membership committee will carefully review your questionnaire and personal profile assessment
                  within 5-7 business days.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-8 w-8 rounded-full bg-accent/10 text-accent font-bold text-sm">
                  2
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Qualification Decision</h3>
                <p className="text-foreground/70 text-sm">
                  We'll evaluate whether you're a good fit for our organization based on your responses and values
                  alignment.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-8 w-8 rounded-full bg-accent/10 text-accent font-bold text-sm">
                  3
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Personal Introduction</h3>
                <p className="text-foreground/70 text-sm">
                  If qualified, a member of our leadership team will reach out to schedule a personal introduction call.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-8 w-8 rounded-full bg-accent/10 text-accent font-bold text-sm">
                  4
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Membership Activation</h3>
                <p className="text-foreground/70 text-sm">
                  Once approved, you'll receive your welcome package and complete member onboarding to begin your
                  journey with us.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader>
              <Mail className="w-8 h-8 text-accent mb-2" />
              <CardTitle className="text-lg">Confirmation Email</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-foreground/70">
                Check your email for a confirmation and receipt of your application.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Calendar className="w-8 h-8 text-accent mb-2" />
              <CardTitle className="text-lg">Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-foreground/70">Expect to hear from us within 5-7 business days.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Users className="w-8 h-8 text-accent mb-2" />
              <CardTitle className="text-lg">Questions?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-foreground/70">
                Contact us at{" "}
                <a href="mailto:hello@deepseabrotherhood.org" className="text-accent hover:underline">
                  hello@deepseabrotherhood.org
                </a>
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="border-border mb-8">
          <CardHeader>
            <CardTitle>What We're Looking For</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-foreground/80 mb-4">
              Our membership evaluation is based on a holistic view of who you are as a person, including:
            </p>
            <ul className="space-y-2 text-foreground/70 text-sm">
              <li className="flex gap-2">
                <span className="text-accent">•</span>
                <span>Alignment with our core values of excellence, integrity, and purposeful growth</span>
              </li>
              <li className="flex gap-2">
                <span className="text-accent">•</span>
                <span>Demonstrated commitment to personal and professional development</span>
              </li>
              <li className="flex gap-2">
                <span className="text-accent">•</span>
                <span>Positive character traits and ethical foundation</span>
              </li>
              <li className="flex gap-2">
                <span className="text-accent">•</span>
                <span>Capacity to contribute meaningfully to our community</span>
              </li>
              <li className="flex gap-2">
                <span className="text-accent">•</span>
                <span>Genuine interest in building lasting relationships with fellow members</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <Button variant="outline">Return to Home</Button>
          </Link>
          <Link href="/membership">
            <Button className="bg-accent text-accent-foreground">Learn About Membership</Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
