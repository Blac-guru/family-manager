// Detailed perk information for comprehensive learning
import { Perk } from "@/lib/types/member";

export interface DetailedPerkInfo extends Perk {
  longDescription: string;
  keyBenefits: string[];
  whatYouWillLearn: string[];
  howItWorks: string[];
  requirements: string[];
  timeline: string;
  successStories: {
    title: string;
    description: string;
    result: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
  nextSteps: string[];
}

export const DETAILED_PERKS: Record<string, DetailedPerkInfo> = {
  "men-1": {
    id: "men-1",
    title: "Executive Mentorship",
    description:
      "One-on-one guidance from industry leaders and successful entrepreneurs",
    icon: "🎯",
    category: "mentorship",
    memberTypes: ["men"],
    status: "available",
    longDescription:
      "Get paired with an accomplished executive who has successfully built and scaled businesses. Your mentor will provide strategic guidance, help navigate challenges, and accelerate your professional growth through regular one-on-one sessions, ongoing support, and access to their network.",
    keyBenefits: [
      "Personal accountability partner",
      "Access to proven business strategies",
      "Introductions to high-value network contacts",
      "Custom development plan tailored to your goals",
      "Priority access to mentor's expertise",
    ],
    whatYouWillLearn: [
      "Strategic decision-making frameworks",
      "Leadership and management skills",
      "Business growth strategies",
      "Financial management best practices",
      "Risk management and mitigation",
      "Building and scaling teams",
    ],
    howItWorks: [
      "1. Complete a mentorship application detailing your goals and challenges",
      "2. Get matched with an executive mentor based on your industry and aspirations",
      "3. Establish monthly mentorship meetings (1-2 hours each)",
      "4. Work on specific business challenges with your mentor's guidance",
      "5. Attend quarterly group sessions with other mentee cohorts",
      "6. Receive ongoing support and accountability throughout the year",
    ],
    requirements: [
      "Active membership in good standing",
      "Genuine commitment to growth and learning",
      "Willingness to implement feedback",
      "At least 2 hours per month for mentorship sessions",
      "Business experience or entrepreneurial aspirations",
    ],
    timeline: "12-month engagement with flexible renewal options",
    successStories: [
      {
        title: "From Startup to Series A",
        description:
          "John, a tech entrepreneur, was struggling with fundraising. His mentor connected him with venture capitalists and helped refine his pitch.",
        result:
          "Successfully raised $2M Series A funding within 6 months of mentorship",
      },
      {
        title: "Leadership Transformation",
        description:
          "Marcus wanted to transition from individual contributor to executive. His mentor coached him through the change.",
        result:
          "Promoted to VP within 9 months with significantly improved team performance",
      },
      {
        title: "Business Pivoting",
        description:
          "David's initial business model wasn't working. His mentor helped identify a better market opportunity.",
        result:
          "Successfully pivoted and grew revenue by 300% in the following year",
      },
    ],
    faqs: [
      {
        question: "How will my mentor be selected?",
        answer:
          "We match you based on your industry, goals, and the mentor's expertise. Our team reviews your application to ensure the best fit possible.",
      },
      {
        question: "What if I don't feel like the match is right?",
        answer:
          "We offer one rematching opportunity within the first 30 days to ensure a productive relationship.",
      },
      {
        question: "Can I change my mentorship focus during the year?",
        answer:
          "Yes, you can work with your mentor to adjust your focus as your business needs evolve.",
      },
      {
        question: "Is there a guarantee of results?",
        answer:
          "While we can't guarantee specific outcomes, members who actively engage report significant improvements in their decision-making and business growth.",
      },
    ],
    nextSteps: [
      "Review the mentorship expectations and time commitment",
      "Prepare a brief overview of your business and goals",
      "Complete the mentorship application",
      "Schedule an intake call with our mentorship coordinator",
      "Get matched with your executive mentor",
    ],
  },
  "men-2": {
    id: "men-2",
    title: "Strategic Network",
    description: "Access to 500+ vetted business leaders globally",
    icon: "🤝",
    category: "networking",
    memberTypes: ["men"],
    status: "available",
    longDescription:
      "Join an exclusive network of accomplished business leaders, entrepreneurs, and executives from around the world. Connect with peers who share your ambitions, exchange ideas, explore partnership opportunities, and build lasting relationships that extend far beyond business transactions.",
    keyBenefits: [
      "Access to 500+ pre-vetted business leaders",
      "Monthly networking events (virtual and in-person)",
      "Exclusive online member directory",
      "Direct messaging and collaboration tools",
      "Partner discounts and referral opportunities",
      "Priority access to member events",
    ],
    whatYouWillLearn: [
      "Best practices from diverse industries",
      "Global business perspectives",
      "Collaboration and partnership opportunities",
      "Market insights from industry leaders",
      "New business models and strategies",
      "Cultural and international business etiquette",
    ],
    howItWorks: [
      "1. Gain access to the secure member directory platform",
      "2. Create your professional profile highlighting your expertise",
      "3. Browse other members and connect with those aligned with your goals",
      "4. Attend curated networking events tailored to your interests",
      "5. Join topic-specific groups and discussion forums",
      "6. Leverage the network for partnerships, referrals, and growth",
    ],
    requirements: [
      "Active membership in good standing",
      "Professional background and credibility",
      "Commitment to ethical business practices",
      "Willingness to give back and help other members",
      "Regular engagement (at least monthly activity)",
    ],
    timeline: "Ongoing membership with quarterly touchpoints",
    successStories: [
      {
        title: "International Partnership",
        description:
          "Richard connected with a European manufacturer through the network. This led to an exclusive distribution partnership.",
        result:
          "Expanded business to 3 European countries with $500K in annual revenue within 18 months",
      },
      {
        title: "Co-founder Discovery",
        description:
          "Alex met his co-founder at a networking event. They discovered complementary skills and shared vision.",
        result:
          "Founded a successful SaaS company now valued at $10M+ serving 1000+ customers",
      },
      {
        title: "Strategic Alliance",
        description:
          "Two members recognized an opportunity to collaborate on a project neither could tackle alone.",
        result:
          "Created a joint venture generating $1.5M in annual revenue for both parties",
      },
    ],
    faqs: [
      {
        question: "Is the member directory really vetted?",
        answer:
          "Yes, all members go through a thorough verification process to ensure authenticity and credibility.",
      },
      {
        question: "Can I meet members one-on-one outside of events?",
        answer:
          "Absolutely! The directory allows direct messaging, and many members arrange private meetings based on mutual interests.",
      },
      {
        question: "How often are networking events held?",
        answer:
          "We host monthly virtual sessions and quarterly in-person events in major cities globally.",
      },
      {
        question: "What if I'm introverted?",
        answer:
          "We offer small group sessions and one-on-one introductions. There are many ways to network that align with different personalities.",
      },
    ],
    nextSteps: [
      "Review the member directory to see who's in the network",
      "Prepare your professional profile and areas of interest",
      "Access the member portal and complete your profile",
      "Attend your first networking event",
      "Schedule one-on-one meetings with compatible members",
    ],
  },
  "men-3": {
    id: "men-3",
    title: "Investment Opportunities",
    description:
      "Exclusive deals and investment circles with vetted opportunities",
    icon: "💼",
    category: "financial",
    memberTypes: ["men"],
    status: "available",
    longDescription:
      "Access curated investment opportunities exclusively available to members. Participate in investment circles, co-invest with other successful entrepreneurs, and gain exposure to pre-vetted startups, real estate deals, and alternative investments managed by experienced professionals.",
    keyBenefits: [
      "Access to pre-vetted investment deals",
      "Participation in investment circles with like-minded members",
      "Lower minimum investment thresholds",
      "Due diligence reports and analysis provided",
      "Co-investment opportunities with other members",
      "Dedicated investment advisor support",
    ],
    whatYouWillLearn: [
      "Investment analysis and due diligence methods",
      "Portfolio diversification strategies",
      "Risk assessment and management",
      "Understanding startup valuations and terms",
      "Real estate investment evaluation",
      "Alternative investment opportunities",
    ],
    howItWorks: [
      "1. Review monthly investment opportunity summaries",
      "2. Analyze detailed investment prospectuses and reports",
      "3. Attend investment webinars with fund managers and entrepreneurs",
      "4. Join investment circles aligned with your interests",
      "5. Commit to investments at agreed terms",
      "6. Receive regular updates and returns reporting",
    ],
    requirements: [
      "Minimum investment capital of $25,000 available",
      "Accredited investor status preferred",
      "Basic financial literacy or willingness to learn",
      "Commitment to review opportunities seriously",
      "Active participation in investment circle discussions",
    ],
    timeline: "Ongoing opportunity with annual review cycles",
    successStories: [
      {
        title: "Early Tech Investment Success",
        description:
          "Robert invested $50K in a member-introduced fintech startup through our investment circle, which gained significant traction.",
        result:
          "Investment grew to $420K valuation in 3 years with Series B funding success",
      },
      {
        title: "Real Estate Syndication",
        description:
          "Michael joined a commercial real estate investment circle with 12 other members, pooling capital for a development project.",
        result:
          "Generated 18% annual returns while sharing risk across the investment group",
      },
      {
        title: "Diversified Portfolio Growth",
        description:
          "Steven accessed 5 different investment opportunities (tech, real estate, healthcare) through our platform.",
        result:
          "Achieved 24% portfolio growth while maintaining manageable risk profile",
      },
    ],
    faqs: [
      {
        question: "Do I need to be an accredited investor?",
        answer:
          "While accredited investor status is preferred, we have opportunities available for non-accredited members. Consult with our investment advisors.",
      },
      {
        question: "What is the typical investment timeline?",
        answer:
          "Investment timelines vary from 3-10 years depending on the opportunity. Details are provided in each investment prospectus.",
      },
      {
        question: "How much due diligence is conducted?",
        answer:
          "Our team conducts comprehensive due diligence including financial analysis, market research, management team verification, and legal review.",
      },
      {
        question: "What happens if an investment underperforms?",
        answer:
          "We provide transparent communication and contingency planning. You retain full decision-making authority on your investments.",
      },
    ],
    nextSteps: [
      "Complete investor profile and financial assessment",
      "Review recent investment opportunities and summaries",
      "Schedule consultation with investment advisor",
      "Join relevant investment circle(s)",
      "Make your first investment commitment",
    ],
  },
  "men-4": {
    id: "men-4",
    title: "Leadership Programs",
    description: "Advanced development workshops held quarterly",
    icon: "📈",
    category: "learning",
    memberTypes: ["men"],
    status: "available",
    longDescription:
      "Participate in intensive leadership development programs designed specifically for executives and entrepreneurs. These quarterly workshops combine expert instruction, peer learning, case studies, and practical exercises to enhance your leadership effectiveness and prepare you for greater challenges.",
    keyBenefits: [
      "Quarterly intensive workshops (3-4 days each)",
      "World-class leadership instructors and facilitators",
      "Peer cohort learning with other executives",
      "Custom case studies from member companies",
      "Executive coaching sessions included",
      "Certification upon completion of full program",
    ],
    whatYouWillLearn: [
      "Strategic leadership and vision setting",
      "Emotional intelligence and self-awareness",
      "Change management and organizational transformation",
      "Executive communication and presence",
      "Decision-making under uncertainty",
      "Building high-performance teams",
    ],
    howItWorks: [
      "1. Enroll in the quarterly cohort-based program",
      "2. Complete pre-workshop assessment and preparation materials",
      "3. Attend intensive 3-day quarterly workshops",
      "4. Participate in peer accountability groups between workshops",
      "5. Receive one-on-one executive coaching",
      "6. Complete capstone project applying learnings to your business",
    ],
    requirements: [
      "Current leadership position or executive responsibilities",
      "Commitment to attend all quarterly sessions",
      "Active participation in peer group discussions",
      "Willingness to engage in self-reflection and feedback",
      "Previous business or organizational experience",
    ],
    timeline: "12-month program with quarterly immersive sessions",
    successStories: [
      {
        title: "Company Turnaround",
        description:
          "Patrick's company was declining until he applied strategic leadership principles from the program, implementing major organizational changes.",
        result:
          "Grew company revenue by 45% while improving employee satisfaction scores by 62%",
      },
      {
        title: "Successful Board Transition",
        description:
          "Thomas completed the leadership program and applied advanced executive skills to secure a board position.",
        result:
          "Transitioned to board director role at major regional nonprofit within 6 months",
      },
      {
        title: "Startup Scaling",
        description:
          "Alex led his startup through explosive growth, applying team-building and organizational design principles.",
        result:
          "Scaled team from 15 to 120 employees while maintaining company culture and securing $15M Series B funding",
      },
    ],
    faqs: [
      {
        question: "What if I can't attend all sessions?",
        answer:
          "Full program requires attendance at all quarterly sessions for certification. However, we offer individual workshop options.",
      },
      {
        question: "Who are the instructors?",
        answer:
          "Our facilitators are experienced executive coaches, organizational development experts, and successful business leaders.",
      },
      {
        question: "Can I bring my executive team?",
        answer:
          "This program is designed for individual executive development. However, we offer customized team programs upon request.",
      },
      {
        question: "What's included in the coaching?",
        answer:
          "Each participant receives 4 individual coaching sessions (1 per quarter) from certified executive coaches.",
      },
    ],
    nextSteps: [
      "Review leadership program curriculum and schedule",
      "Complete leadership assessment and readiness evaluation",
      "Confirm quarterly attendance commitment",
      "Join your cohort kickoff orientation call",
      "Begin pre-workshop preparation materials",
    ],
  },
  "men-5": {
    id: "men-5",
    title: "Legacy Building Framework",
    description: "Frameworks and strategies for generational wealth creation",
    icon: "🏆",
    category: "resources",
    memberTypes: ["men"],
    status: "available",
    longDescription:
      "Learn comprehensive strategies for building and preserving generational wealth. Access expert-developed frameworks for wealth planning, business succession, estate planning, tax optimization, and impact investing to create lasting prosperity for your family and community.",
    keyBenefits: [
      "Comprehensive wealth planning frameworks",
      "Access to wealth preservation strategies",
      "Business succession planning guidance",
      "Tax optimization and legal structure advice",
      "Family wealth governance models",
      "Impact investing and legacy opportunities",
    ],
    whatYouWillLearn: [
      "Generational wealth planning strategies",
      "Business succession and exit planning",
      "Advanced tax planning and optimization",
      "Estate planning and asset protection",
      "Family governance and communication",
      "Philanthropic and impact investing",
    ],
    howItWorks: [
      "1. Complete wealth profile assessment and goal setting",
      "2. Access proprietary legacy planning toolkit and templates",
      "3. Attend wealth strategy seminars led by experts",
      "4. Receive personalized recommendations based on your situation",
      "5. Connect with estate planning, tax, and legal professionals",
      "6. Implement and monitor your legacy strategy",
    ],
    requirements: [
      "Significant business or investment assets",
      "Genuine interest in long-term wealth planning",
      "Openness to working with professional advisors",
      "Commitment to family wealth discussions",
      "Active status with the brotherhood",
    ],
    timeline: "Ongoing resource with annual strategy reviews",
    successStories: [
      {
        title: "Successful Generational Transition",
        description:
          "Charles implemented the legacy framework, successfully transitioning his $50M business to his son while minimizing tax liability.",
        result:
          "Family retained 89% of business value with smooth transition and next-generation leadership ready",
      },
      {
        title: "Wealth Diversification",
        description:
          "Howard used the framework to diversify his wealth across multiple entities while building a charitable fund.",
        result:
          "Created $10M charitable foundation while reducing personal tax burden by $2.3M over 5 years",
      },
      {
        title: "Family Governance Success",
        description:
          "Richard established family wealth governance structures and communication protocols using the framework.",
        result:
          "Unified family on wealth strategy with three siblings, preventing common family wealth conflicts",
      },
    ],
    faqs: [
      {
        question: "Do I need to hire professionals?",
        answer:
          "We recommend working with qualified estate planning, tax, and legal professionals. We provide referrals to our vetted advisor network.",
      },
      {
        question: "How does this differ from standard financial planning?",
        answer:
          "Our focus is specifically on multi-generational wealth strategies, family governance, and legacy beyond just portfolio management.",
      },
      {
        question: "Can I include family members?",
        answer:
          "Family member workshops are available. We offer specialized programs for educating the next generation.",
      },
      {
        question: "What if I don't have children?",
        answer:
          "The framework applies to any legacy goals, including charitable giving, mentoring the next generation, or institutional impact.",
      },
    ],
    nextSteps: [
      "Complete wealth profile and legacy goal assessment",
      "Review the legacy planning framework overview",
      "Schedule consultation with legacy planning specialist",
      "Gather financial and business documentation",
      "Begin implementing strategy with professional advisors",
    ],
  },
  "men-6": {
    id: "men-6",
    title: "Global Access",
    description: "International member network benefits and events",
    icon: "🌍",
    category: "networking",
    memberTypes: ["men"],
    status: "available",
    longDescription:
      "Expand your reach globally through our international network of members and partners in 45+ countries. Participate in global events, access international business opportunities, receive support while traveling, and build cross-border relationships with accomplished leaders worldwide.",
    keyBenefits: [
      "Global member directory with 2000+ international professionals",
      "Annual global summit in rotating locations",
      "Regional hubs with local networking events",
      "International business opportunity access",
      "Travel concierge and local support services",
      "Cross-border mentoring and partnerships",
    ],
    whatYouWillLearn: [
      "International business practices and protocols",
      "Cross-cultural communication and leadership",
      "Global market opportunities and entry strategies",
      "International partnership development",
      "Global economic trends and implications",
      "International regulatory and compliance basics",
    ],
    howItWorks: [
      "1. Access global member directory and profiles",
      "2. Register for annual global summit and regional events",
      "3. Connect with members in your target regions",
      "4. Schedule international business introductions",
      "5. Leverage local member support while traveling",
      "6. Explore cross-border opportunities and partnerships",
    ],
    requirements: [
      "Active brother status",
      "Interest in international business expansion",
      "Willingness to support other members globally",
      "Flexibility for international travel",
      "Openness to cross-cultural collaboration",
    ],
    timeline: "Ongoing global access with annual summit attendance",
    successStories: [
      {
        title: "Market Expansion Success",
        description:
          "Kevin wanted to expand his technology services to Europe. Through our global network, he connected with members in UK and Germany.",
        result:
          "Successfully established operations in 3 European countries with $5M in new revenue within 18 months",
      },
      {
        title: "International Partnership",
        description:
          "Raymond met a member from Japan at our global summit, leading to a strategic joint venture opportunity.",
        result:
          "Launched successful Asia-Pacific operation with partnership, generating consistent revenue stream",
      },
      {
        title: "Global Summit Breakthrough",
        description:
          "Nathan attended the annual global summit and connected with members from Singapore, Brazil, and Canada.",
        result:
          "Developed three international strategic partnerships that diversified revenue by 35%",
      },
    ],
    faqs: [
      {
        question: "Do I need to travel frequently?",
        answer:
          "Travel is optional but encouraged. Many relationships can start virtually, but in-person meetings deepen connections.",
      },
      {
        question: "What support is provided when traveling?",
        answer:
          "Members receive concierge support, local introductions, business infrastructure access, and networking event invitations.",
      },
      {
        question: "How many countries are included?",
        answer:
          "We have active member communities in 45+ countries across 6 continents with established regional hubs.",
      },
      {
        question: "What's the cost of the global summit?",
        answer:
          "Summit costs are heavily subsidized for members. Location and dates are announced 9 months in advance.",
      },
    ],
    nextSteps: [
      "Explore the global member directory",
      "Identify target regions and members for connection",
      "Review upcoming global events and regional hubs",
      "Complete global travel profile",
      "Register for next global summit or regional event",
    ],
  },
  "men-7": {
    id: "men-7",
    title: "Annual Strategy Retreat",
    description: "Exclusive week-long retreat with peer leaders",
    icon: "🏔️",
    category: "events",
    memberTypes: ["men"],
    status: "available",
    longDescription:
      "Join an elite group of accomplished leaders for an exclusive week-long retreat at a premium destination. Combine strategic business planning with wellness, relationship building, and personal development in an intimate setting designed to foster deep connections and transformative growth.",
    keyBenefits: [
      "7-day immersive retreat at luxury venue",
      "Curated peer cohort of 30-40 leaders",
      "Expert facilitators and keynote speakers",
      "One-on-one business strategy sessions",
      "Wellness and personal development activities",
      "Exclusive networking and relationship building",
    ],
    whatYouWillLearn: [
      "Strategic business planning and execution",
      "Leadership vision and goal setting",
      "Peer problem-solving and collaboration",
      "Personal wellness and work-life balance",
      "Advanced business strategy techniques",
      "Building lasting peer accountability",
    ],
    howItWorks: [
      "1. Apply and interview for retreat selection",
      "2. Prepare your business challenges and goals",
      "3. Travel to retreat location (expenses fully covered)",
      "4. Participate in group strategy sessions",
      "5. Receive individual business strategy coaching",
      "6. Form accountability partnerships with peers",
    ],
    requirements: [
      "Senior leadership position or entrepreneur status",
      "Minimum 5 years of business/leadership experience",
      "Commitment to full 7-day participation",
      "Openness to vulnerability and peer feedback",
      "Willingness to give back to other members",
    ],
    timeline: "Annual retreat held in Q3, typically 7 days",
    successStories: [
      {
        title: "Strategic Pivot Success",
        description:
          "Brian attended the retreat facing a tough decision about business direction. Through peer feedback and expert guidance, he found clarity.",
        result:
          "Implemented new strategy that increased profitability by 52% while improving team satisfaction significantly",
      },
      {
        title: "Executive Team Formation",
        description:
          "Four members who met at the retreat formed an accountability partnership that continues years later.",
        result:
          "Each member's business grew 40% over 3 years due to ongoing peer guidance and support",
      },
      {
        title: "Life Balance Transformation",
        description:
          "Edward restructured his business around wellness lessons learned at the retreat, creating better delegation.",
        result:
          "Reduced his work hours by 30% while growing revenue by 28% through better systems and team",
      },
    ],
    faqs: [
      {
        question: "What is the application process?",
        answer:
          "We review applications to ensure good cohort fit. You'll complete a questionnaire and brief interview with the retreat director.",
      },
      {
        question: "What if I'm not comfortable with emotional openness?",
        answer:
          "The retreat is designed to be inclusive. You participate at your comfort level - sharing is encouraged but not forced.",
      },
      {
        question: "Are expenses fully covered?",
        answer:
          "Retreat lodging, meals, and activities are included. You cover travel to the retreat location.",
      },
      {
        question: "Can I bring family?",
        answer:
          "The retreat is for members only, but we offer family activities the final day and partner programs available.",
      },
    ],
    nextSteps: [
      "Review retreat location and dates for upcoming year",
      "Complete retreat application",
      "Schedule interview with retreat director",
      "Prepare your business strategy questions",
      "Get confirmed as member of retreat cohort",
    ],
  },
  "men-8": {
    id: "men-8",
    title: "Private Community Platform",
    description:
      "Exclusive online platform for member discussions and collaboration",
    icon: "💻",
    category: "resources",
    memberTypes: ["men"],
    status: "available",
    longDescription:
      "Access our proprietary online community platform designed exclusively for members. Share insights, ask questions, collaborate on projects, access exclusive resources, and build deeper relationships with peers from around the world in a secure, moderated environment.",
    keyBenefits: [
      "Secure private community with 1000+ members",
      "Topic-specific discussion forums and groups",
      "Resource library with exclusive content",
      "Direct messaging for peer connections",
      "Event registration and calendar management",
      "Expert Q&A sessions and webinars",
    ],
    whatYouWillLearn: [
      "Industry best practices from peer discussions",
      "Solutions to common business challenges",
      "Emerging opportunities from member insights",
      "Diverse perspectives on strategy and leadership",
      "Collaborative problem-solving approaches",
      "Latest trends in business and market dynamics",
    ],
    howItWorks: [
      "1. Create your secure member profile",
      "2. Browse and join discussion groups of interest",
      "3. Participate in daily member discussions",
      "4. Access exclusive resource library content",
      "5. Attend monthly expert webinars",
      "6. Build direct relationships with selected members",
    ],
    requirements: [
      "Active brother status",
      "Email for account creation and notifications",
      "Commitment to respectful, professional communication",
      "Willingness to share knowledge with other members",
      "Basic internet access and digital literacy",
    ],
    timeline: "24/7 access to platform with continuous updates",
    successStories: [
      {
        title: "Problem Solved Through Platform",
        description:
          "Cameron posted a question about employee retention challenges on the platform and received 47 responses with practical solutions.",
        result:
          "Implemented recommended strategies and reduced turnover by 35% within 6 months",
      },
      {
        title: "Business Partnership Discovery",
        description:
          "Two members connected through the platform's tech industry forum and discovered complementary business capabilities.",
        result:
          "Formed strategic partnership generating $8M in combined revenue in first year",
      },
      {
        title: "Resource Access Value",
        description:
          "Victor accessed contract templates, financial models, and best practice guides from the platform's resource library.",
        result:
          "Saved $50K+ in consulting fees and accelerated business setup timeline by 4 months",
      },
    ],
    faqs: [
      {
        question: "Is my information private and secure?",
        answer:
          "Yes, all platform communications are encrypted and private. We comply with industry security standards.",
      },
      {
        question: "Can I control my visibility and privacy?",
        answer:
          "Yes, you can adjust privacy settings for your profile and control who can contact you directly.",
      },
      {
        question: "What kind of content is available?",
        answer:
          "Resources include contract templates, financial models, business frameworks, market research, and expert guides.",
      },
      {
        question: "Are there moderators to prevent spam?",
        answer:
          "Yes, our team actively moderates discussions to maintain professional, relevant, and respectful conversations.",
      },
    ],
    nextSteps: [
      "Create your member profile with professional information",
      "Browse and join relevant discussion groups",
      "Access the resource library for immediate value",
      "Attend monthly expert webinar",
      "Make first connection with a peer member",
    ],
  },
  "women-1": {
    id: "women-1",
    title: "Leadership Circles",
    description: "Peer-led groups for strategic growth and problem-solving",
    icon: "👥",
    category: "networking",
    memberTypes: ["women"],
    status: "available",
    longDescription:
      "Join curated small-group circles of accomplished women leaders who meet monthly to solve real challenges, share resources, and hold each other accountable. Each circle blends strategic problem-solving with confidential peer support and expert facilitation.",
    keyBenefits: [
      "Curated peer group of 8-12 leaders",
      "Monthly facilitated sessions",
      "Accountability partners and goal tracking",
      "Safe, confidential environment",
      "Cross-industry insights and resources",
      "Warm introductions to extended network",
    ],
    whatYouWillLearn: [
      "Structured peer problem-solving",
      "Decision-making with diverse perspectives",
      "Conflict resolution and influence",
      "Personal brand positioning",
      "Negotiation strategies",
      "Goal setting with accountability",
    ],
    howItWorks: [
      "1. Complete a brief profile to be matched to a circle",
      "2. Get onboarded into a group aligned by goals and stage",
      "3. Attend monthly 90-minute facilitated sessions",
      "4. Rotate hot-seat problem-solving each session",
      "5. Track goals with your accountability partner",
      "6. Access circle-only chat and resources between sessions",
    ],
    requirements: [
      "Active membership",
      "Willingness to share challenges candidly",
      "Commitment to monthly attendance",
      "Respect for confidentiality",
      "Desire to both give and receive support",
    ],
    timeline: "Ongoing; circles operate in rolling 6-month cycles",
    successStories: [
      {
        title: "Career Inflection Support",
        description:
          "Amelia used her circle to pressure-test a VP offer and negotiate terms with confidence.",
        result:
          "Secured a 22% compensation increase and added budget for a direct hire",
      },
      {
        title: "Product Launch Clarity",
        description:
          "Priya workshopped her go-to-market plan with her circle and refined messaging and pricing.",
        result: "Launched successfully, exceeding first-quarter targets by 18%",
      },
      {
        title: "Board Readiness",
        description:
          "Helen leveraged circle feedback to shape her board pitch and narrative.",
        result: "Appointed to her first advisory board within 4 months",
      },
    ],
    faqs: [
      {
        question: "How are circles formed?",
        answer:
          "We match by seniority, industry mix, goals, and meeting availability to maximize value and psychological safety.",
      },
      {
        question: "What if I miss a session?",
        answer:
          "You can review notes and connect with your accountability partner. Repeated absences may trigger re-seating to keep momentum.",
      },
      {
        question: "Are sessions recorded?",
        answer:
          "No. Confidentiality is protected; only shared notes and action items are captured.",
      },
      {
        question: "Is there facilitation?",
        answer:
          "Yes, each circle has a trained facilitator to keep sessions structured and balanced.",
      },
    ],
    nextSteps: [
      "Complete the leadership circle intake form",
      "Confirm your availability window",
      "Get matched to a circle",
      "Attend your circle kickoff session",
      "Set goals with your accountability partner",
    ],
  },
  "women-2": {
    id: "women-2",
    title: "Career Advancement Programs",
    description:
      "Personalized coaching for career acceleration and skill development",
    icon: "📊",
    category: "learning",
    memberTypes: ["women"],
    status: "available",
    longDescription:
      "A structured career accelerator combining 1:1 coaching, targeted skill sprints, and executive-level feedback. Designed to help you secure promotions, expand scope, or transition into higher-impact roles with a clear, measurable plan.",
    keyBenefits: [
      "Personalized career roadmap",
      "Bi-weekly coaching sessions",
      "Interview and promotion preparation",
      "Executive communication practice",
      "Sponsorship introductions where relevant",
      "Portfolio and case review support",
    ],
    whatYouWillLearn: [
      "Strategic career positioning",
      "Influence without authority",
      "Executive-ready communication",
      "Stakeholder management",
      "Promotion dossier building",
      "Negotiation for compensation and scope",
    ],
    howItWorks: [
      "1. Complete a baseline assessment and promotion goal",
      "2. Match with a coach aligned to your function",
      "3. Attend bi-weekly coaching with action plans",
      "4. Join skill sprints on communication and influence",
      "5. Mock interviews and promo packet reviews",
      "6. Track milestones toward your next role",
    ],
    requirements: [
      "Clear career goal (promotion, scope expansion, or transition)",
      "Commitment to bi-weekly sessions for 3-6 months",
      "Willingness to apply feedback between sessions",
      "Current role with growth runway",
      "Manager support helpful but not required",
    ],
    timeline: "3-6 month accelerator with bi-weekly coaching",
    successStories: [
      {
        title: "Promotion to Director",
        description:
          "Sara built a promotion packet and practiced executive communication through the program.",
        result: "Promoted to Director with 28% compensation uplift",
      },
      {
        title: "Role Transition Success",
        description:
          "Leila transitioned from operations to product using targeted skill sprints and interview prep.",
        result: "Landed senior product role at a Fortune 500 within 5 months",
      },
      {
        title: "Scope Expansion",
        description:
          "Janelle used the program to negotiate broader remit and resources.",
        result:
          "Expanded team headcount by 3 and increased budget by 18% while securing a title bump",
      },
    ],
    faqs: [
      {
        question: "Do I need manager approval?",
        answer:
          "Not required, but manager alignment can accelerate outcomes. We provide a template to align expectations.",
      },
      {
        question: "Is this suitable for career changers?",
        answer:
          "Yes. We tailor the roadmap and skill sprints to your target function and industry.",
      },
      {
        question: "How is progress measured?",
        answer:
          "We set milestones (scope, interviews, sponsor meetings) and track against them bi-weekly.",
      },
      {
        question: "Can this help with compensation negotiations?",
        answer:
          "Absolutely. We include negotiation prep, scripts, and mock scenarios.",
      },
    ],
    nextSteps: [
      "Set your target role and timeframe",
      "Complete the career accelerator intake",
      "Match with your coach",
      "Schedule your first coaching session",
      "Begin your first skill sprint",
    ],
  },
  "women-3": {
    id: "women-3",
    title: "Investment Network Access",
    description: "Access to venture capital and equity opportunities",
    icon: "💰",
    category: "financial",
    memberTypes: ["women"],
    status: "available",
    longDescription:
      "Connect with a vetted network of investors, angels, and venture partners who actively fund women-led initiatives. Get pitch feedback, capital introductions, and co-investment opportunities alongside experienced investors.",
    keyBenefits: [
      "Warm introductions to active investors",
      "Pitch prep and feedback sessions",
      "Deal room with active opportunities",
      "Co-investment with experienced members",
      "Term sheet and valuation guidance",
      "Investor office hours and AMAs",
    ],
    whatYouWillLearn: [
      "Fundraising strategy and sequencing",
      "Building an investor-ready narrative",
      "Valuation basics and cap tables",
      "Negotiating term sheets",
      "Data room and diligence prep",
      "Investor relationship management",
    ],
    howItWorks: [
      "1. Submit a brief venture or investment profile",
      "2. Join monthly investor office hours",
      "3. Participate in pitch practice sessions",
      "4. Access the deal room for live opportunities",
      "5. Receive curated introductions to aligned investors",
      "6. Co-invest with member syndicates when eligible",
    ],
    requirements: [
      "Active membership",
      "Clear fundraising or investing goal",
      "Prepared deck or investment thesis (draft acceptable)",
      "Willingness to share metrics confidentially",
      "Openness to feedback and iteration",
    ],
    timeline: "Rolling access with quarterly pitch showcases",
    successStories: [
      {
        title: "Seed Round Closed",
        description:
          "Nadia refined her deck in pitch practice and met two angels through the network.",
        result: "Closed a $750K seed round in 10 weeks",
      },
      {
        title: "Strategic Co-Invest",
        description:
          "A member syndicate co-invested with an external VC in a healthtech startup.",
        result:
          "Participated in $1.8M round with clear pro-rata rights secured",
      },
      {
        title: "Valuation Confidence",
        description:
          "Elise negotiated better terms after valuation coaching and mock negotiations.",
        result:
          "Improved post-money valuation by 19% compared to initial offers",
      },
    ],
    faqs: [
      {
        question: "Is this only for founders?",
        answer:
          "No. Founders, angels, and operators exploring investing are welcome. We tailor support to your role.",
      },
      {
        question: "Do you invest directly?",
        answer:
          "We facilitate connections and member-led syndicates; the brotherhood itself does not deploy capital.",
      },
      {
        question: "What stage companies are supported?",
        answer:
          "Primarily pre-seed to Series B. We also surface select growth-stage opportunities.",
      },
      {
        question: "Can I learn to angel invest?",
        answer:
          "Yes. We host angel education sessions and pair new investors with experienced members.",
      },
    ],
    nextSteps: [
      "Clarify your fundraising or investing objective",
      "Upload your deck or thesis to the deal room",
      "Book an investor office hours slot",
      "Join the next pitch practice",
      "Request curated introductions",
    ],
  },
  "women-4": {
    id: "women-4",
    title: "Executive Coaching",
    description: "Personalized mentorship from C-suite leaders",
    icon: "🎓",
    category: "mentorship",
    memberTypes: ["women"],
    status: "available",
    longDescription:
      "One-on-one executive coaching tailored to your leadership goals. Work with seasoned C-suite mentors to strengthen executive presence, refine strategic judgment, and navigate complex organizational dynamics with confidence.",
    keyBenefits: [
      "Dedicated C-suite coach",
      "Custom leadership development plan",
      "Executive presence and communication drills",
      "Live scenario coaching for critical moments",
      "Network leverage for strategic introductions",
      "Confidential sounding board",
    ],
    whatYouWillLearn: [
      "Executive decision frameworks",
      "Board and stakeholder communication",
      "Managing up and across",
      "Crisis and change leadership",
      "Influence and gravitas",
      "Strategic prioritization",
    ],
    howItWorks: [
      "1. Define leadership outcomes and blind spots",
      "2. Match with a coach aligned to your industry",
      "3. Meet twice monthly for 60-minute sessions",
      "4. Practice with live scenarios and recordings",
      "5. Receive feedback and micro-habits between sessions",
      "6. Track progress against agreed milestones",
    ],
    requirements: [
      "Senior manager level or above",
      "Clear leadership goals",
      "Time for bi-monthly sessions",
      "Openness to candid feedback",
      "Confidentiality commitment",
    ],
    timeline: "3-6 month coaching engagements with renewal option",
    successStories: [
      {
        title: "Boardroom Confidence",
        description:
          "Mina rehearsed board updates and tough Q&A with her coach.",
        result:
          "Earned praise from the board and secured budget approval for her program",
      },
      {
        title: "Crisis Navigation",
        description:
          "Aisha worked through a major reorg communication plan in coaching.",
        result:
          "Executed reorg with minimal attrition and maintained team engagement",
      },
      {
        title: "Executive Presence Boost",
        description:
          "Laura refined her narrative and delivery for all-hands meetings.",
        result: "Employee engagement scores for her org rose 11 points",
      },
    ],
    faqs: [
      {
        question: "How are coaches selected?",
        answer:
          "We maintain a bench of vetted C-suite and senior executive coaches across industries.",
      },
      {
        question: "Is this different from mentorship?",
        answer:
          "Yes. This is structured coaching with goals, practice, and accountability, not ad-hoc advice.",
      },
      {
        question: "Can my company sponsor this?",
        answer:
          "Yes. We provide a sponsorship request template and outcome framing for employers.",
      },
      {
        question: "Do sessions include recordings?",
        answer:
          "Recordings are optional and only with your consent. Many prefer live practice without recording for candor.",
      },
    ],
    nextSteps: [
      "Set your leadership outcomes",
      "Complete the coaching intake",
      "Get matched with a coach",
      "Book your first two sessions",
      "Agree on milestones and feedback cadence",
    ],
  },
  "women-5": {
    id: "women-5",
    title: "Wealth Building Strategies",
    description: "Generational wealth and financial planning resources",
    icon: "💎",
    category: "resources",
    memberTypes: ["women"],
    status: "available",
    longDescription:
      "Build a resilient, long-term wealth plan tailored to your goals. Learn tax-smart investing, protection strategies, estate planning, and philanthropic approaches designed to create durable prosperity and autonomy.",
    keyBenefits: [
      "Personalized wealth roadmap",
      "Tax and legal structure guidance",
      "Diversified portfolio frameworks",
      "Estate and protection planning",
      "Access to vetted advisors",
      "Impact and philanthropy options",
    ],
    whatYouWillLearn: [
      "Asset allocation and diversification",
      "Tax-efficient investing basics",
      "Risk management and insurance",
      "Estate planning essentials",
      "Family financial communication",
      "Impact investing opportunities",
    ],
    howItWorks: [
      "1. Complete a wealth goals intake",
      "2. Review your personalized strategy map",
      "3. Join workshops on tax, estate, and investing",
      "4. Meet vetted advisors as needed",
      "5. Implement portfolio and protection steps",
      "6. Review annually and adjust",
    ],
    requirements: [
      "Active membership",
      "Financial goals defined (growth, protection, legacy)",
      "Willingness to share financial snapshot confidentially",
      "Openness to professional advice",
      "Commitment to annual reviews",
    ],
    timeline: "Annual planning cycle with quarterly check-ins",
    successStories: [
      {
        title: "Tax Efficiency Win",
        description:
          "Renee restructured her holdings after the program's tax session.",
        result: "Reduced tax burden by an estimated $42K in the first year",
      },
      {
        title: "Portfolio Confidence",
        description:
          "Tanya diversified her concentrated stock position with advisor guidance.",
        result:
          "Cut single-stock exposure from 62% to 25% while maintaining growth targets",
      },
      {
        title: "Estate Plan Completed",
        description:
          "Elena finalized a will and trust after workshops demystified the process.",
        result:
          "Protected heirs and reduced potential probate delays significantly",
      },
    ],
    faqs: [
      {
        question: "Do I need a high net worth to join?",
        answer:
          "No. We tailor guidance to your stage, from early accumulation to complex estates.",
      },
      {
        question: "Do you provide investment products?",
        answer:
          "We are product-agnostic and focus on education and vetted advisor access.",
      },
      {
        question: "Can I include my partner?",
        answer:
          "Yes. Joint sessions are available upon request for aligned planning.",
      },
      {
        question: "Is this financial advice?",
        answer:
          "We provide education and referrals. Formal advice comes from licensed professionals you choose.",
      },
    ],
    nextSteps: [
      "List your top 3 financial goals",
      "Complete the wealth intake",
      "Attend the next wealth workshop",
      "Meet a vetted advisor if needed",
      "Schedule your first quarterly review",
    ],
  },
  "women-6": {
    id: "women-6",
    title: "Leadership Platform",
    description:
      "Visibility opportunities to lead, speak, and showcase expertise",
    icon: "🌟",
    category: "events",
    memberTypes: ["women"],
    status: "available",
    longDescription:
      "Gain visibility through speaking slots, panel placements, authored pieces, and leadership spotlights across our events and publications. We help you package your expertise, pitch effectively, and secure platforms that elevate your professional brand.",
    keyBenefits: [
      "Curated speaking and panel opportunities",
      "Story and signature talk development",
      "Media and publication placements",
      "Profile features in community channels",
      "Speaker coaching and rehearsal",
      "Network amplification of your content",
    ],
    whatYouWillLearn: [
      "Crafting a compelling signature talk",
      "Pitching yourself for stages and media",
      "Storytelling with data and narrative",
      "Presence on panels and interviews",
      "Content repurposing for reach",
      "Building a thought leadership roadmap",
    ],
    howItWorks: [
      "1. Define your expertise pillars and target audiences",
      "2. Build a speaker/media kit with our templates",
      "3. Rehearse with a coach and receive feedback",
      "4. Get pitched to aligned stages and publications",
      "5. Deliver, collect assets, and repurpose content",
      "6. Continue visibility cadence quarterly",
    ],
    requirements: [
      "Clear topic areas of expertise",
      "Time to rehearse and deliver",
      "Professional headshots/bio (we can help refine)",
      "Willingness to meet deadlines",
      "Comfort with public visibility",
    ],
    timeline: "2-4 month cycles aligned to event calendars",
    successStories: [
      {
        title: "Conference Spotlight",
        description:
          "Jocelyn delivered her first keynote after refining her talk with our coaches.",
        result:
          "Generated 3 enterprise leads and was invited to two additional events",
      },
      {
        title: "Media Feature",
        description:
          "Anika secured an industry publication feature via our pitching support.",
        result: "Increased inbound partnership requests by 26%",
      },
      {
        title: "Panel Presence",
        description:
          "Camille joined a high-visibility panel, boosting her internal credibility.",
        result: "Received executive sponsorship for a strategic initiative",
      },
    ],
    faqs: [
      {
        question: "Do I need prior speaking experience?",
        answer:
          "No. We coach first-time speakers through rehearsal and structure.",
      },
      {
        question: "What kinds of events are available?",
        answer:
          "Industry conferences, community events, virtual summits, podcasts, and internal company sessions.",
      },
      {
        question: "Can you ghostwrite?",
        answer:
          "We provide templates and editing support; we do not ghostwrite full talks or articles.",
      },
      {
        question: "How are opportunities allocated?",
        answer:
          "We match based on topic fit, readiness, and event timelines to ensure quality placements.",
      },
    ],
    nextSteps: [
      "Clarify your expertise pillars",
      "Assemble your bio and headshots",
      "Draft your signature talk outline",
      "Schedule a rehearsal session",
      "Submit availability for upcoming events",
    ],
  },
  "women-7": {
    id: "women-7",
    title: "Annual Women's Summit",
    description: "200+ accomplished women for networking and learning",
    icon: "📢",
    category: "events",
    memberTypes: ["women"],
    status: "available",
    longDescription:
      "Our flagship annual summit convenes 200+ accomplished women across industries for two days of strategy, leadership development, and meaningful connection. Expect curated sessions, mastermind breakouts, and intentional networking that turns into long-term collaboration.",
    keyBenefits: [
      "Access to 200+ vetted leaders",
      "Keynotes and tactical workshops",
      "Mastermind breakouts by stage/sector",
      "Private sponsor lounges and talent showcases",
      "On-site coaching and profile building",
      "Post-summit deal room and community",
    ],
    whatYouWillLearn: [
      "Emerging trends across industries",
      "Leadership tactics from peer operators",
      "Partnership and deal structuring",
      "Personal brand amplification",
      "Negotiation and influence refreshers",
      "Wellness practices for sustained performance",
    ],
    howItWorks: [
      "1. Register and select your tracks",
      "2. Join pre-summit virtual mixer for matches",
      "3. Attend two-day in-person summit",
      "4. Join mastermind breakouts and coaching labs",
      "5. Access post-summit community and deal room",
      "6. Book follow-up sessions with new connections",
    ],
    requirements: [
      "Active membership",
      "Ability to attend the 2-day event",
      "Openness to peer collaboration",
      "Consent to networking matching",
      "Willingness to share goals for curated intros",
    ],
    timeline: "Annual 2-day summit with 6-week pre/post programming",
    successStories: [
      {
        title: "Partnership Formed",
        description:
          "Two members met in a mastermind breakout and partnered on a joint product launch.",
        result:
          "Co-launched within 90 days and generated $600K in first-quarter revenue",
      },
      {
        title: "Talent Match",
        description:
          "A founder met her future COO through sponsor lounge introductions.",
        result:
          "Hired within 45 days, accelerating operations and reducing burnout",
      },
      {
        title: "Investor Connection",
        description:
          "A growth-stage founder met an investor during a curated roundtable.",
        result: "Secured a $1.2M follow-on investment after the summit",
      },
    ],
    faqs: [
      {
        question: "Is travel covered?",
        answer:
          "Travel is self-funded; we provide discounted hotel blocks and on-site meals.",
      },
      {
        question: "Can I speak at the summit?",
        answer:
          "Yes, apply through the leadership platform track for speaking consideration.",
      },
      {
        question: "Will there be virtual access?",
        answer:
          "Keynotes are streamed. Workshops and masterminds are in-person only for intimacy.",
      },
      {
        question: "How are matches made?",
        answer:
          "We use your goals, sector, and stage to create curated tables and 1:1 intros.",
      },
    ],
    nextSteps: [
      "Reserve your summit ticket",
      "Submit your goals and interests",
      "Join the pre-summit mixer",
      "Plan your travel with discounted hotel block",
      "Book post-summit follow-up sessions",
    ],
  },
  "women-8": {
    id: "women-8",
    title: "Online Community",
    description: "Private network with 1000+ professionals worldwide",
    icon: "🌐",
    category: "resources",
    memberTypes: ["women"],
    status: "available",
    longDescription:
      "A secure, women-led digital community to exchange advice, templates, opportunities, and support. Join topic channels, attend expert AMAs, and collaborate with members globally in a respectful, moderated environment.",
    keyBenefits: [
      "Private, moderated community",
      "Topic channels and local chapters",
      "Resource and template library",
      "Direct messaging and intros",
      "Weekly expert AMAs",
      "Event calendar and replays",
    ],
    whatYouWillLearn: [
      "Practical solutions from peers",
      "Templates and playbooks for execution",
      "Emerging trends shared by operators",
      "Collaboration opportunities across regions",
      "Hiring and vendor recommendations",
      "Mindset and wellness practices",
    ],
    howItWorks: [
      "1. Create your profile and select interest channels",
      "2. Introduce yourself in the welcome thread",
      "3. Join weekly AMAs or watch replays",
      "4. Share asks/offers and browse opportunities",
      "5. Access and contribute to the resource library",
      "6. Attend virtual meetups and local chapter events",
    ],
    requirements: [
      "Active membership",
      "Respectful, inclusive communication",
      "Willingness to contribute and support",
      "Email for notifications",
      "Basic digital literacy",
    ],
    timeline: "Always-on community with weekly programming",
    successStories: [
      {
        title: "Hiring Win",
        description:
          "Daniela found a vetted fractional CMO through the community within a week of posting.",
        result:
          "Reduced search time and launched campaigns that lifted pipeline by 23%",
      },
      {
        title: "Template Time-Saver",
        description:
          "Mara used community templates to revamp her sales playbook.",
        result: "Cut onboarding time for new reps by 40%",
      },
      {
        title: "Cross-Border Collaboration",
        description:
          "Two members in different regions co-created a webinar series after meeting in a channel.",
        result: "Generated 1,200 qualified leads across markets",
      },
    ],
    faqs: [
      {
        question: "Is the community women-only?",
        answer:
          "Yes, to maintain a dedicated space for women leaders while inviting guest experts selectively.",
      },
      {
        question: "How is safety enforced?",
        answer:
          "Moderation, clear community guidelines, and rapid response to any violations.",
      },
      {
        question: "Can I promote my services?",
        answer:
          "Value-first sharing is encouraged; overt promotion belongs in designated channels with guidelines.",
      },
      {
        question: "Are there dues beyond membership?",
        answer:
          "No additional fees; some premium workshops may have optional costs.",
      },
    ],
    nextSteps: [
      "Activate your community account",
      "Join your top 3 interest channels",
      "Post your intro and current asks",
      "Attend the next live AMA",
      "Share one resource or lesson with the community",
    ],
  },
};
