"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Users,
  MapPin,
  Building2,
  Search,
  Sparkles,
  ArrowRight,
  BadgeCheck,
  Eye,
  MessageCircle,
  Mail,
  Phone,
  Calendar,
  User,
  X,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { getMemberDirectory } from "@/lib/services/firestore";
import { canMembersChat, getOrCreateConversation } from "@/lib/services/chat";
import { MemberDirectoryEntry } from "@/lib/types/member";
import { useAuthenticatedMember } from "@/hooks/use-authenticated-member";
import { useRouter } from "next/navigation";
import { MEMBER_TYPE_INFO } from "@/lib/constants/member";

type FamilyBranch = {
  grandparent: string;
  children: string[];
  grandchildrenByChild: Record<string, string[]>;
};

const FAMILY_BRANCHES: FamilyBranch[] = [
  {
    grandparent: "A.DAMAR OKOTH",
    children: [
      "JOSEPH ACHAR",
      "HELLEN OBUYA",
      "MAREN OSUMBA",
      "MARTIN OKOTH",
      "RUTH AKINYI",
    ],
    grandchildrenByChild: {
      "JOSEPH ACHAR": ["Cleophas Owawa", "Molly Achar"],
      "HELLEN OBUYA": [
        "Abel Obuya",
        "Faith Obuya",
        "Godwin Obuya",
        "Javan Obuya",
        "Awino Obuya",
      ],
      "MAREN OSUMBA": [
        "Jim Osumba",
        "Tay Osumba",
        "Herbert Osumba",
        "Asu Osumba",
        "Mikal Osumba",
        "Anyango Osumba",
        "Orpah Osumba",
      ],
      "MARTIN OKOTH": [
        "Benard Atito",
        "Felix Martin",
        "Gorety Martin",
        "Ronnie Martin",
        "Vero Martin",
        "Edwin Martin",
        "Beatrice Adhiambo",
      ],
      "RUTH AKINYI": [
        "Fidel Sokia",
        "Fisher Sokia",
        "Festus Sokia",
        "Winnie Sokia",
        "Mashage Sokia",
      ],
    } as Record<string, string[]>,
  },
  {
    grandparent: "B .REBECCA OKOTH",
    children: [
      "GRACE OLIMO",
      "ANNE KOMINO",
      "PHILIP OKOTH",
      "JEMIMA OKOTH",
      "NAOMI OGUTU",
    ],
    grandchildrenByChild: {
      "GRACE OLIMO": [
        "Beatrice Olimo",
        "Gladys Olimo",
        "Nancy Olimo",
        "Marbel Olimo",
        "Edwina Olimo",
        "Pheny Olimo",
      ],
      "ANNE KOMINO": ["Emily Emily", "Elijah Elijah"],
      "PHILIP OKOTH": [
        "Evance Philip",
        "Hosea Philip",
        "Lucky Philip",
        "Opondo Philip",
      ],
      "JEMIMA OKOTH": ["Bonke Nyayumba"],
      "NAOMI OGUTU": [
        "Gordon Owino",
        "Diana Ogutu",
        "Dorn Ogutu",
        "Edith Ogutu",
        "Brian Ogutu",
      ],
    } as Record<string, string[]>,
  },
  {
    grandparent: "C.MAGRET OKOTH",
    children: ["JOHN OKOTH", "AMOS OKOTH", "BOAZ OKOTH"],
    grandchildrenByChild: {
      "JOHN OKOTH": [
        "Eunice Akoth",
        "Mercy John",
        "Jill Mbeki",
        "Sanko Rashid",
        "Remmy John",
        "Phylis John",
        "Joy John",
        "Baya John",
        "Asly John",
        "Anold John",
      ],
      "AMOS OKOTH": ["Konrad Odhiambo", "Lynn Amos", "Flecha Amos"],
      "BOAZ OKOTH": [
        "Jabez Ochieng",
        "Shaban Boaz",
        "Harrison Okoth Boaz",
        "Rayvance Rolex",
        "Boaz Junior",
        "Steve Owiti",
        "Tillen Owiti",
        "Vallary Owiti",
      ],
    } as Record<string, string[]>,
  },
  {
    grandparent: "D.DORCAS OKOTH",
    children: ["TITUS OKOTH", "JANE ODERO", "DAVID OKOTH"],
    grandchildrenByChild: {
      "TITUS OKOTH": [
        "Wilson Lando",
        "Leonard Okech",
        "Richard Ochom",
        "Mahalath",
        "Dorcas",
        "Steve Titus",
        "Elizabeth Titus",
        "Barrack Titus",
        "Susan Titus",
      ],
      "JANE ODERO": ["Faith Odero", "Tony Odero", "Leah Odero", "Anne Odero"],
      "DAVID OKOTH": [
        "James David",
        "Ariana David",
        "Kenya David",
        "Tony David",
        "Last Born David",
      ],
    } as Record<string, string[]>,
  },
  {
    grandparent: "E.GRACE OKOTH",
    children: [
      "DENIS OKOTH",
      "JEPHTHAH OKOTH",
      "ALICE ACHIENG'",
      "JOEL OKOTH",
      "GIDEON OKOTH",
      "SARAH ANYANGO",
    ],
    grandchildrenByChild: {
      "DENIS OKOTH": [
        "Movin Akumu",
        "Derick Akumu",
        "Lizz Denis",
        "Marion Denis",
        "Bryton Denis",
      ],
      "JEPHTHAH OKOTH": [
        "Treeza Agwanda",
        "Harrison Kones",
        "Victoria Akech",
        "Tabitha Abib",
        "Sheryl Achieng'",
        "Ellen White",
        "Faiza Jeff",
      ],
      "ALICE ACHIENG'": [
        "Victor Osumba",
        "Devota Osumba",
        "Grace Osumba",
        "Nehemia Osumba",
        "Agnes Osumba",
        "Roselyne Osumba",
        "Frederick Osumba",
        "Barrack Obama",
        "Griffin Osumba",
      ],
      "JOEL OKOTH": [
        "Roselyn Akoth",
        "Grace Awuor",
        "Susana Ngeta",
        "Anthony Joel",
        "Ezekiel Omondi",
        "Mavel Junior",
        "Dalex Ochieng",
        "Harrison Ochieng",
        "Marion Ochieng",
      ],
      "GIDEON OKOTH": [
        "Brenda Gideon",
        "Hunk Harry",
        "Rashid Adnan",
        "Pervine Trent",
      ],
      "SARAH ANYANGO": [
        "Ruth Odida",
        "Evita Odida",
        "Leah Odida",
        "Adah Odida",
        "James Odida",
      ],
    } as Record<string, string[]>,
  },
  {
    grandparent: "E.FLORAH OKOTH",
    children: ["PRISCAH RANGILI", "JOYCE OCHIENG'", "ZADOCK OKOTH"],
    grandchildrenByChild: {
      "PRISCAH RANGILI": ["Wendy Rangili", "Cecil Rangili"],
      "JOYCE OCHIENG'": [
        "Mortis Ochieng'",
        "Peace Ochieng'",
        "Sydney Ochieng'",
        "Joy Ochieng'",
        "Joseph Ochieng'",
      ],
      "ZADOCK OKOTH": [
        "Sydney Aludo",
        "Robert Zadock",
        "Akeyo Zadock",
        "Ominde Zadock",
      ],
    } as Record<string, string[]>,
  },
  {
    grandparent: "G.ELSIE ODIPO",
    children: ["RACHEL OBUYA"],
    grandchildrenByChild: {
      "RACHEL OBUYA": ["Allan Obuya", "Carro Obuya"],
    } as Record<string, string[]>,
  },
  {
    grandparent: "H.MIN MOI",
    children: ["DANIEL MOI OKOTH", "EUNICE OSANO", "LENCER AUMA"],
    grandchildrenByChild: {
      "DANIEL MOI OKOTH": [
        "Lorna Hazel Moi",
        "Harriet Ochieng",
        "Junior Okoth Moi",
      ],
      "EUNICE OSANO": ["Kerry Osano", "Priscah Unia"],
      "LENCER AUMA": ["Brian", "Shedrick", "Felix", "Florah"],
    } as Record<string, string[]>,
  },
];

const normalizeName = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const buildGenerationIndex = () => {
  const grandparents: string[] = [];
  const children: string[] = [];
  const grandchildren: string[] = [];

  FAMILY_BRANCHES.forEach((branch) => {
    grandparents.push(branch.grandparent);
    branch.children.forEach((child) => {
      children.push(child);
      const grandchildrenList = branch.grandchildrenByChild[child] || [];
      grandchildrenList.forEach((grandchild: string) =>
        grandchildren.push(grandchild),
      );
    });
  });

  return {
    grandparents: new Set(grandparents.map(normalizeName)),
    children: new Set(children.map(normalizeName)),
    grandchildren: new Set(grandchildren.map(normalizeName)),
  };
};

const GENERATION_INDEX = buildGenerationIndex();

const buildOrderIndex = () => {
  const order = new Map<string, number>();
  let index = 0;

  FAMILY_BRANCHES.forEach((branch) => {
    branch.children.forEach((child) => {
      order.set(normalizeName(child), index++);
      const grandchildrenList = branch.grandchildrenByChild[child] || [];
      grandchildrenList.forEach((grandchild) => {
        order.set(normalizeName(grandchild), index++);
      });
    });
  });

  return order;
};

const ORDER_INDEX = buildOrderIndex();

const getProfileFullName = (profile: MemberDirectoryEntry["profile"]) =>
  `${profile.firstName ?? ""} ${profile.lastName ?? ""}`.trim();

export default function MemberDirectoryPage() {
  const router = useRouter();
  const { member: currentMember } = useAuthenticatedMember();
  const [members, setMembers] = useState<MemberDirectoryEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [industryFilter, setIndustryFilter] = useState("all");
  const [countryFilter, setCountryFilter] = useState("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [fullscreenImage, setFullscreenImage] = useState<string | null>(null);
  const [startingChat, setStartingChat] = useState<string | null>(null);

  useEffect(() => {
    const loadDirectory = async () => {
      const data = await getMemberDirectory();
      setMembers(data);
      setLoading(false);
    };

    loadDirectory();
  }, []);

  const industries = useMemo(() => {
    const set = new Set<string>();
    members.forEach((m) => m.profile.industry && set.add(m.profile.industry));
    return ["all", ...Array.from(set).sort()];
  }, [members]);

  const countries = useMemo(() => {
    const set = new Set<string>();
    members.forEach((m) => m.profile.country && set.add(m.profile.country));
    return ["all", ...Array.from(set).sort()];
  }, [members]);

  const filteredMembers = useMemo(() => {
    const term = search.toLowerCase().trim();
    const filtered = members.filter(({ profile }) => {
      // Filter out the logged-in user
      if (currentMember && profile.id === currentMember.profile.id) {
        return false;
      }

      const normalizedName = normalizeName(getProfileFullName(profile));
      const inOrderedFamily = normalizedName
        ? ORDER_INDEX.has(normalizedName)
        : false;

      if (!inOrderedFamily) {
        return false;
      }

      const matchesSearch = term
        ? [
            profile.firstName,
            profile.lastName,
            profile.email,
            profile.industry,
            profile.country,
            profile.city,
          ]
            .filter(Boolean)
            .some((field) => field!.toLowerCase().includes(term))
        : true;

      const matchesIndustry =
        industryFilter === "all" || profile.industry === industryFilter;
      const matchesCountry =
        countryFilter === "all" || profile.country === countryFilter;

      return matchesSearch && matchesIndustry && matchesCountry;
    });

    return filtered.slice().sort((a, b) => {
      const nameA = normalizeName(getProfileFullName(a.profile));
      const nameB = normalizeName(getProfileFullName(b.profile));
      const rankA = ORDER_INDEX.get(nameA) ?? Number.MAX_SAFE_INTEGER;
      const rankB = ORDER_INDEX.get(nameB) ?? Number.MAX_SAFE_INTEGER;
      return rankA - rankB;
    });
  }, [members, search, industryFilter, countryFilter, currentMember]);

  const memberIndustry = currentMember?.profile.industry;
  const memberCountry = currentMember?.profile.country;

  const getGenerationConfig = (profile: MemberDirectoryEntry["profile"]) => {
    const normalizedName = normalizeName(getProfileFullName(profile));

    if (normalizedName && GENERATION_INDEX.grandparents.has(normalizedName)) {
      return {
        color: "#8B5A2B",
        border: "border-[#8B5A2B]/60",
        bar: "bg-[#8B5A2B]/95",
        text: "text-white",
        subtext: "text-white/80",
        badgeBg: "bg-white/15",
        badgeText: "text-white",
        badgeBorder: "border-white/30",
      };
    }

    if (normalizedName && GENERATION_INDEX.children.has(normalizedName)) {
      return {
        color: "#2C6E99",
        border: "border-[#2C6E99]/60",
        bar: "bg-[#2C6E99]/95",
        text: "text-white",
        subtext: "text-white/80",
        badgeBg: "bg-white/15",
        badgeText: "text-white",
        badgeBorder: "border-white/30",
      };
    }

    if (normalizedName && GENERATION_INDEX.grandchildren.has(normalizedName)) {
      return {
        color: "#5B3C9D",
        border: "border-[#5B3C9D]/60",
        bar: "bg-[#5B3C9D]/95",
        text: "text-white",
        subtext: "text-white/80",
        badgeBg: "bg-white/15",
        badgeText: "text-white",
        badgeBorder: "border-white/30",
      };
    }

    const fallback = () => {
      if (profile.membershipType === "children") {
        return {
          color: "#5B3C9D",
          border: "border-[#5B3C9D]/55",
          bar: "bg-[#5B3C9D]/90",
          text: "text-white",
          subtext: "text-white/80",
          badgeBg: "bg-white/15",
          badgeText: "text-white",
          badgeBorder: "border-white/30",
        };
      }

      return {
        color: "#2C6E99",
        border: "border-[#2C6E99]/55",
        bar: "bg-[#2C6E99]/90",
        text: "text-white",
        subtext: "text-white/80",
        badgeBg: "bg-white/15",
        badgeText: "text-white",
        badgeBorder: "border-white/30",
      };
    };

    return fallback();
  };

  return (
    <div className="member-gradient min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          className="rounded-2xl border border-white/10 bg-gradient-to-r from-[#1F2A3A] via-[#243547] to-[#1C2F44] text-white p-6 shadow-2xl"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <p className="uppercase text-xs font-semibold tracking-widest text-[#F5C58A]">
                Family Directory
              </p>
              <h1 className="text-3xl font-bold mt-1">
                Find members by occupation
              </h1>
              <p className="text-white/80 mt-2 max-w-2xl">
                Discover family members by occupation, country, or town. Chat is
                available—start by viewing profiles and connecting with
                relatives.
              </p>
              {memberIndustry ? (
                <div className="inline-flex items-center gap-2 mt-3 text-sm bg-white/10 rounded-full px-3 py-1">
                  <Sparkles size={16} />
                  <span>Suggested: {memberIndustry}</span>
                </div>
              ) : null}
            </div>
            <div className="flex gap-2">
              <Badge className="bg-white/15 text-white border border-white/20">
                <Users size={14} className="mr-1" />
                {members.length || "--"} members
              </Badge>
              <Badge className="bg-white/15 text-white border border-white/20">
                <Building2 size={14} className="mr-1" />
                {industries.length ? industries.length - 1 : "--"} occupations
              </Badge>
            </div>
          </div>
        </motion.div>

        <Card className="border-white/10 bg-white/90 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <Search size={18} className="text-[#8B5A2B]" />
              Filter members
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-3 gap-3">
              <div className="space-y-1">
                <p className="text-xs text-foreground/60">Search</p>
                <div className="flex items-center gap-2 border border-[#E7DCCF] rounded-lg px-3 py-2 bg-white">
                  <Search size={16} className="text-[#3C4A59]" />
                  <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Name, email, occupation, location"
                    className="border-0 shadow-none focus-visible:ring-0 p-0"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-xs text-foreground/60">Occupation</p>
                <select
                  className="w-full border border-[#E7DCCF] rounded-lg px-3 py-2 bg-white text-[#0B1B2B]"
                  value={industryFilter}
                  onChange={(e) => setIndustryFilter(e.target.value)}
                >
                  {industries.map((ind) => (
                    <option key={ind} value={ind}>
                      {ind === "all" ? "All occupations" : ind}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <p className="text-xs text-foreground/60">Country</p>
                <select
                  className="w-full border border-[#E7DCCF] rounded-lg px-3 py-2 bg-white text-[#0B1B2B]"
                  value={countryFilter}
                  onChange={(e) => setCountryFilter(e.target.value)}
                >
                  {countries.map((c) => (
                    <option key={c} value={c}>
                      {c === "all" ? "All countries" : c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {memberIndustry ? (
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  className="rounded-full bg-white/80 text-[#0B1B2B] hover:bg-white"
                  onClick={() => setIndustryFilter(memberIndustry)}
                >
                  <Sparkles size={14} className="mr-2" />
                  My occupation
                </Button>
                {memberCountry ? (
                  <Button
                    variant="secondary"
                    size="sm"
                    className="rounded-full bg-white/80 text-[#0B1B2B] hover:bg-white"
                    onClick={() => setCountryFilter(memberCountry)}
                  >
                    <MapPin size={14} className="mr-2" />
                    My country
                  </Button>
                ) : null}
                <Button
                  variant="ghost"
                  size="sm"
                  className="rounded-full text-[#3C4A59] hover:text-[#0B1B2B]"
                  onClick={() => {
                    setIndustryFilter("all");
                    setCountryFilter("all");
                  }}
                >
                  Reset
                </Button>
              </div>
            ) : null}
          </CardContent>
        </Card>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-40 rounded-xl bg-foreground/5 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredMembers.map(({ profile }) => {
              const generation = getGenerationConfig(profile);
              return (
                <motion.div
                  key={profile.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={{ duration: 0.18, delay: 0.02 }}
                >
                  <Card
                    className={`relative h-full overflow-hidden shadow-xl ${generation.border}`}
                    style={{
                      borderColor: generation.color,
                      boxShadow: `0 18px 40px -28px ${generation.color}80`,
                      backgroundColor: generation.color,
                    }}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-start gap-3">
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <button
                              onClick={() =>
                                setFullscreenImage(
                                  profile.profilePicture ||
                                    `https://ui-avatars.com/api/?name=${profile.firstName}+${profile.lastName}&size=400&background=0ea5e9&color=fff&bold=true`,
                                )
                              }
                              className="flex-shrink-0 group relative"
                            >
                              <Avatar
                                className="h-16 w-16 border-2 transition-colors cursor-pointer"
                                style={{ borderColor: generation.color }}
                              >
                                <AvatarImage
                                  src={
                                    profile.profilePicture ||
                                    `https://ui-avatars.com/api/?name=${profile.firstName}+${profile.lastName}&size=200&background=0ea5e9&color=fff&bold=true`
                                  }
                                  alt={`${profile.firstName} ${profile.lastName}`}
                                />
                                <AvatarFallback className="bg-accent text-accent-foreground">
                                  {profile.firstName[0]}
                                  {profile.lastName[0]}
                                </AvatarFallback>
                              </Avatar>
                              <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <Eye size={20} className="text-white" />
                              </div>
                            </button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>View profile photo</p>
                          </TooltipContent>
                        </Tooltip>
                        <div className="flex-1 min-w-0">
                          <p className={`text-xs ${generation.subtext}`}>
                            {profile.email}
                          </p>
                          <CardTitle className={`text-lg ${generation.text}`}>
                            {profile.firstName} {profile.lastName}
                          </CardTitle>
                          <div className="flex flex-wrap gap-2 mt-2">
                            {profile.industry ? (
                              <Badge
                                variant="secondary"
                                className={`${generation.badgeBg} ${generation.badgeText} ${generation.badgeBorder} border`}
                              >
                                <Building2 size={14} className="mr-1" />
                                {profile.industry}
                              </Badge>
                            ) : null}
                            <Badge
                              variant="outline"
                              className={`flex items-center gap-1 ${generation.badgeBorder} ${generation.badgeText} ${generation.badgeBg}`}
                            >
                              <MapPin size={14} />
                              {profile.city ? `${profile.city}, ` : ""}
                              {profile.country || "N/A"}
                            </Badge>
                          </div>
                          <Badge
                            variant="outline"
                            className={`text-xs uppercase tracking-wide ${generation.badgeBorder} ${generation.badgeText} ${generation.badgeBg} w-fit`}
                          >
                            {profile.status}
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p
                        className={`text-sm ${generation.subtext} min-h-[48px]`}
                      >
                        {profile.bio || "No bio provided yet."}
                      </p>
                      <div
                        className={`flex items-center justify-between text-xs ${generation.subtext}`}
                      >
                        <span>
                          Joined{" "}
                          {new Date(profile.joinDate).toLocaleDateString(
                            "en-US",
                            {
                              year: "numeric",
                              month: "short",
                            },
                          )}
                        </span>
                        <span className="capitalize">
                          {MEMBER_TYPE_INFO[profile.membershipType]?.label ||
                            profile.membershipType}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Dialog
                          open={selectedId === profile.id}
                          onOpenChange={(open) =>
                            setSelectedId(open ? profile.id : null)
                          }
                        >
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                size="sm"
                                className="flex-1 bg-[#0B1B2B] text-white"
                                onClick={() => setSelectedId(profile.id)}
                              >
                                <Eye size={16} className="mr-2" />
                                View
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>View contact details</p>
                            </TooltipContent>
                          </Tooltip>

                          <DialogContent className="max-w-md border border-white/20 bg-[#0B1B2B]/75 text-white shadow-2xl backdrop-blur-xl">
                            <DialogHeader>
                              <div className="flex items-center gap-3 mb-2">
                                <Avatar className="h-16 w-16 border-2 border-white/30">
                                  <AvatarImage
                                    src={
                                      profile.profilePicture ||
                                      `https://ui-avatars.com/api/?name=${profile.firstName}+${profile.lastName}&size=200&background=0ea5e9&color=fff&bold=true`
                                    }
                                    alt={`${profile.firstName} ${profile.lastName}`}
                                  />
                                  <AvatarFallback className="bg-white/10 text-white">
                                    {profile.firstName[0]}
                                    {profile.lastName[0]}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <DialogTitle className="text-white">
                                    {profile.firstName} {profile.lastName}
                                  </DialogTitle>
                                  <DialogDescription className="text-white/70">
                                    Joined{" "}
                                    {new Date(
                                      profile.joinDate,
                                    ).toLocaleDateString("en-US", {
                                      year: "numeric",
                                      month: "long",
                                      day: "numeric",
                                    })}
                                  </DialogDescription>
                                </div>
                              </div>
                            </DialogHeader>

                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="space-y-4 pt-4"
                            >
                              <div className="space-y-3">
                                <div className="flex items-start gap-3 p-3 rounded-lg bg-white/10 border border-white/15">
                                  <Mail
                                    size={18}
                                    className="text-[#F5C58A] mt-0.5 flex-shrink-0"
                                  />
                                  <div className="flex-1 min-w-0">
                                    <p className="text-xs text-white/60 font-medium uppercase tracking-wide">
                                      Email
                                    </p>
                                    <p className="text-sm text-white break-words">
                                      {profile.email}
                                    </p>
                                  </div>
                                </div>

                                {profile.phone ? (
                                  <div className="flex items-start gap-3 p-3 rounded-lg bg-white/10 border border-white/15">
                                    <Phone
                                      size={18}
                                      className="text-[#F5C58A] mt-0.5 flex-shrink-0"
                                    />
                                    <div className="flex-1 min-w-0">
                                      <p className="text-xs text-white/60 font-medium uppercase tracking-wide">
                                        Phone
                                      </p>
                                      <p className="text-sm text-white">
                                        {profile.phone}
                                      </p>
                                    </div>
                                  </div>
                                ) : null}

                                <div className="flex items-start gap-3 p-3 rounded-lg bg-white/10 border border-white/15">
                                  <MapPin
                                    size={18}
                                    className="text-[#F5C58A] mt-0.5 flex-shrink-0"
                                  />
                                  <div className="flex-1 min-w-0">
                                    <p className="text-xs text-white/60 font-medium uppercase tracking-wide">
                                      Location
                                    </p>
                                    <p className="text-sm text-white">
                                      {profile.city ? `${profile.city}, ` : ""}
                                      {profile.country || "N/A"}
                                    </p>
                                  </div>
                                </div>

                                {profile.industry ? (
                                  <div className="flex items-start gap-3 p-3 rounded-lg bg-white/10 border border-white/15">
                                    <Building2
                                      size={18}
                                      className="text-[#F5C58A] mt-0.5 flex-shrink-0"
                                    />
                                    <div className="flex-1 min-w-0">
                                      <p className="text-xs text-white/60 font-medium uppercase tracking-wide">
                                        Occupation
                                      </p>
                                      <p className="text-sm text-white">
                                        {profile.industry}
                                      </p>
                                    </div>
                                  </div>
                                ) : null}

                                {profile.bio ? (
                                  <div className="flex items-start gap-3 p-3 rounded-lg bg-white/5 border border-white/10">
                                    <BadgeCheck
                                      size={18}
                                      className="text-[#F5C58A] mt-0.5 flex-shrink-0"
                                    />
                                    <div className="flex-1 min-w-0">
                                      <p className="text-xs text-white/60 font-medium uppercase tracking-wide mb-1">
                                        Bio
                                      </p>
                                      <p className="text-sm text-white/80 leading-relaxed">
                                        {profile.bio}
                                      </p>
                                    </div>
                                  </div>
                                ) : null}
                              </div>

                              <div className="flex items-center justify-between pt-2 border-t border-white/15">
                                <Badge
                                  variant="outline"
                                  className="capitalize border-emerald-300/40 text-emerald-100 bg-emerald-500/10"
                                >
                                  <BadgeCheck size={14} className="mr-1" />
                                  {profile.status}
                                </Badge>
                                <Badge
                                  variant="secondary"
                                  className="bg-white/15 text-white"
                                >
                                  <User size={14} className="mr-1" />
                                  {MEMBER_TYPE_INFO[profile.membershipType]
                                    ?.label || profile.membershipType}
                                </Badge>
                              </div>
                            </motion.div>
                          </DialogContent>
                        </Dialog>

                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              size="sm"
                              variant="outline"
                              className="px-3 border-[#E7DCCF] text-[#3C4A59] hover:text-[#0B1B2B]"
                              disabled={
                                !currentMember ||
                                !canMembersChat(
                                  currentMember.profile,
                                  profile,
                                ) ||
                                startingChat === profile.id
                              }
                              onClick={async () => {
                                if (!currentMember) return;
                                setStartingChat(profile.id);
                                try {
                                  const conversation =
                                    await getOrCreateConversation(
                                      currentMember.profile.id,
                                      profile.id,
                                    );
                                  if (conversation) {
                                    router.push(
                                      `/member/chat/${conversation.id}`,
                                    );
                                  }
                                } catch (error) {
                                  console.error("Error starting chat:", error);
                                } finally {
                                  setStartingChat(null);
                                }
                              }}
                            >
                              <MessageCircle size={16} />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>
                              {!currentMember ||
                              !canMembersChat(currentMember.profile, profile)
                                ? `Only members in ${
                                    currentMember?.profile.industry ||
                                    "your occupation"
                                  } can chat`
                                : "Start a conversation"}
                            </p>
                          </TooltipContent>
                        </Tooltip>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}

            {!filteredMembers.length && !loading ? (
              <Card className="md:col-span-2 lg:col-span-3 border-white/10 bg-white/90 shadow-xl">
                <CardContent className="py-10 flex flex-col items-center justify-center text-center space-y-3">
                  <Sparkles className="text-[#8B5A2B]" size={28} />
                  <p className="text-[#0B1B2B] font-medium">No members found</p>
                  <p className="text-[#3C4A59] text-sm">
                    Try clearing filters or searching by a different keyword.
                  </p>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      setIndustryFilter("all");
                      setCountryFilter("all");
                      setSearch("");
                    }}
                  >
                    <ArrowRight size={14} className="mr-2" />
                    Reset filters
                  </Button>
                </CardContent>
              </Card>
            ) : null}
          </div>
        )}

        {/* Fullscreen Image Viewer */}
        {fullscreenImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFullscreenImage(null)}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 cursor-zoom-out"
          >
            <button
              onClick={() => setFullscreenImage(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10"
              aria-label="Close fullscreen"
            >
              <X size={24} className="text-white" />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.2 }}
              src={fullscreenImage}
              alt="Member profile"
              className="max-w-full max-h-full object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </div>
    </div>
  );
}
