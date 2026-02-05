"use client";

import type React from "react";
import { useState } from "react";
import { Check, ChevronRight, ChevronLeft, AlertCircle } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type FormStep =
  | "basic"
  | "education"
  | "family"
  | "documents"
  | "vetting"
  | "review";

interface QuestionnaireData {
  // Basic Information
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  membershipCategory: string;

  // Education
  highestEducation: string;
  institution: string;
  fieldOfStudy: string;
  graduationYear: string;
  currentEducationStatus: string;

  // Work & Family
  workStatus: string;
  occupation: string;
  company: string;
  maritalStatus: string;
  spouseEnrollmentInterest: boolean;
  numChildren: string;
  childrenEnrollmentInterest: boolean;

  hasParents: string; // "both" | "single" | "none"
  parentalStatus: string; // "both-living" | "one-living" | "deceased"
  housingStatus: string; // "owns" | "rents" | "other"

  // Document uploads
  educationDocuments: File[];
  identificationDocuments: File[];

  // Character & Vetting
  backgroundInfo: string;
  motivation: string;
  values: string;
}

export default function Apply() {
  const [currentStep, setCurrentStep] = useState<FormStep>("basic");
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<QuestionnaireData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    membershipCategory: "men",
    highestEducation: "",
    institution: "",
    fieldOfStudy: "",
    graduationYear: "",
    currentEducationStatus: "",
    workStatus: "employed",
    occupation: "",
    company: "",
    maritalStatus: "single",
    spouseEnrollmentInterest: false,
    numChildren: "0",
    childrenEnrollmentInterest: false,
    hasParents: "both",
    parentalStatus: "both-living",
    housingStatus: "rents",
    educationDocuments: [],
    identificationDocuments: [],
    backgroundInfo: "",
    motivation: "",
    values: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateStep = (step: FormStep): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === "basic") {
      if (!formData.firstName.trim())
        newErrors.firstName = "First name is required";
      if (!formData.lastName.trim())
        newErrors.lastName = "Last name is required";
      if (!formData.email.trim()) {
        newErrors.email = "Email is required";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = "Please enter a valid email";
      }
      if (!formData.phone.trim()) newErrors.phone = "Phone is required";
      if (!formData.dateOfBirth)
        newErrors.dateOfBirth = "Date of birth is required";
    }

    if (step === "education") {
      if (!formData.highestEducation)
        newErrors.highestEducation =
          "Please select your highest education level";
      if (!formData.institution.trim())
        newErrors.institution = "Institution name is required";
      if (!formData.fieldOfStudy.trim())
        newErrors.fieldOfStudy = "Field of study is required";
      if (!formData.currentEducationStatus)
        newErrors.currentEducationStatus =
          "Please select your current education status";
    }

    if (step === "family") {
      if (!formData.workStatus)
        newErrors.workStatus = "Work status is required";
      if (formData.workStatus === "employed" && !formData.occupation.trim())
        newErrors.occupation = "Occupation is required";
      if (formData.workStatus === "employed" && !formData.company.trim())
        newErrors.company = "Company name is required";
    }

    if (step === "documents") {
      if (formData.educationDocuments.length === 0)
        newErrors.educationDocuments =
          "At least one education document is required";
      if (formData.identificationDocuments.length === 0)
        newErrors.identificationDocuments =
          "At least one identification document is required";
      if (!formData.hasParents)
        newErrors.hasParents = "Please specify your parental situation";
      if (!formData.housingStatus)
        newErrors.housingStatus = "Please specify your housing status";
    }

    if (step === "vetting") {
      if (!formData.backgroundInfo.trim())
        newErrors.backgroundInfo = "Please tell us about your background";
      if (!formData.motivation.trim())
        newErrors.motivation = "Please share your motivation for joining";
      if (!formData.values.trim())
        newErrors.values = "Please share your core values";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value, type } = e.target;
    const finalValue =
      type === "checkbox" ? (e.target as HTMLInputElement).checked : value;

    setFormData((prev) => ({ ...prev, [name]: finalValue }));
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name } = e.target;
    const file = e.target.files?.[0] || null;

    if (file) {
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setErrors((prev) => ({
          ...prev,
          [name]: "File size must be less than 5MB",
        }));
        return;
      }
      // Validate file type
      const validTypes = ["application/pdf", "image/jpeg", "image/png"];
      if (!validTypes.includes(file.type)) {
        setErrors((prev) => ({
          ...prev,
          [name]: "Only PDF, JPEG, and PNG files are allowed",
        }));
        return;
      }

      if (name === "educationDocuments") {
        setFormData((prev) => ({
          ...prev,
          educationDocuments: [...prev.educationDocuments, file],
        }));
      } else if (name === "identificationDocuments") {
        setFormData((prev) => ({
          ...prev,
          identificationDocuments: [...prev.identificationDocuments, file],
        }));
      }

      if (errors[name]) {
        setErrors((prev) => {
          const newErrors = { ...prev };
          delete newErrors[name];
          return newErrors;
        });
      }
    }
  };

  const removeEducationDocument = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      educationDocuments: prev.educationDocuments.filter((_, i) => i !== index),
    }));
  };

  const removeIdentificationDocument = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      identificationDocuments: prev.identificationDocuments.filter(
        (_, i) => i !== index
      ),
    }));
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      const steps: FormStep[] = [
        "basic",
        "education",
        "family",
        "documents",
        "vetting",
        "review",
      ];
      const nextIndex = steps.indexOf(currentStep) + 1;
      if (nextIndex < steps.length) {
        setCurrentStep(steps[nextIndex]);
      }
    }
  };

  const handlePrev = () => {
    const steps: FormStep[] = [
      "basic",
      "education",
      "family",
      "documents",
      "vetting",
      "review",
    ];
    const prevIndex = steps.indexOf(currentStep) - 1;
    if (prevIndex >= 0) {
      setCurrentStep(steps[prevIndex]);
    }
  };

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => {
      window.location.href = "/apply/success";
    }, 1500);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20 pb-20">
        <Card className="border-accent max-w-md w-full">
          <CardContent className="pt-12 pb-12 text-center">
            <div className="inline-block p-4 bg-accent/10 rounded-full mb-6 animate-pulse">
              <Check size={40} className="text-accent" />
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-2">
              Questionnaire Submitted!
            </h2>
            <p className="text-foreground/80 mb-2">
              Thank you for your interest in joining us.
            </p>
            <p className="text-sm text-foreground/60">
              Redirecting you to our confirmation page...
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-20">
      {/* Hero Section */}
      <section className="hero-section relative min-h-80 flex items-center justify-center mb-8">
        <div className="absolute inset-0 -z-10">
          <img
            src="/connection-network-light.jpg"
            alt="Membership"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 to-background" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 text-balance">
            Make The First Move
          </h1>
          <p className="text-xl text-foreground/70">
            Help us understand who you are so we can ensure the right fit
          </p>
        </div>
      </section>

      {/* Main Questionnaire Section */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress Indicator */}
        <div className="mb-12">
          <div className="flex justify-between mb-4">
            {[
              "Basic Info",
              "Education",
              "Work & Family",
              "Documents",
              "Character",
              "Review",
            ].map((label, i) => {
              const steps: FormStep[] = [
                "basic",
                "education",
                "family",
                "documents",
                "vetting",
                "review",
              ];
              const isActive = steps.indexOf(currentStep) >= i;
              const isCurrent = steps.indexOf(currentStep) === i;

              return (
                <div key={label} className="flex items-center gap-2">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                      isCurrent
                        ? "bg-accent text-accent-foreground"
                        : isActive
                        ? "bg-accent/50 text-accent"
                        : "bg-border text-foreground/40"
                    }`}
                  >
                    {i + 1}
                  </div>
                  {i < 5 && (
                    <div
                      className={`w-8 h-0.5 transition-all ${
                        steps.indexOf(currentStep) > i
                          ? "bg-accent"
                          : "bg-border"
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-2xl">
              {currentStep === "basic" && "Basic Information"}
              {currentStep === "education" && "Academic Background"}
              {currentStep === "family" && "Work & Family"}
              {currentStep === "documents" && "Documents & Personal Details"}
              {currentStep === "vetting" && "Character & Background Profile"}
              {currentStep === "review" && "Review Your Application"}
            </CardTitle>
            <CardDescription>
              {currentStep === "basic" && "Let's start with the essentials"}
              {currentStep === "education" &&
                "Tell us about your academic journey"}
              {currentStep === "family" &&
                "Share details about your professional and personal life"}
              {currentStep === "documents" &&
                "Submit supporting documents and additional personal information"}
              {currentStep === "vetting" &&
                "Help us understand who you are beyond credentials (Personal profile assessment)"}
              {currentStep === "review" &&
                "Please review your information before submitting"}
            </CardDescription>
          </CardHeader>

          <CardContent>
            {/* STEP 1: BASIC INFORMATION */}
            {currentStep === "basic" && (
              <div className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="firstName"
                      className="block text-sm font-semibold text-foreground mb-2"
                    >
                      First Name *
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="John"
                      className={`w-full px-4 py-2 bg-background border rounded text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent ${
                        errors.firstName
                          ? "border-destructive"
                          : "border-border"
                      }`}
                    />
                    {errors.firstName && (
                      <p className="text-destructive text-xs mt-1 flex gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.firstName}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="lastName"
                      className="block text-sm font-semibold text-foreground mb-2"
                    >
                      Last Name *
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Doe"
                      className={`w-full px-4 py-2 bg-background border rounded text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent ${
                        errors.lastName ? "border-destructive" : "border-border"
                      }`}
                    />
                    {errors.lastName && (
                      <p className="text-destructive text-xs mt-1 flex gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.lastName}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-foreground mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className={`w-full px-4 py-2 bg-background border rounded text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent ${
                      errors.email ? "border-destructive" : "border-border"
                    }`}
                  />
                  {errors.email && (
                    <p className="text-destructive text-xs mt-1 flex gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-foreground mb-2"
                  >
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 123-4567"
                    className={`w-full px-4 py-2 bg-background border rounded text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent ${
                      errors.phone ? "border-destructive" : "border-border"
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-destructive text-xs mt-1 flex gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="dateOfBirth"
                    className="block text-sm font-semibold text-foreground mb-2"
                  >
                    Date of Birth *
                  </label>
                  <input
                    type="date"
                    id="dateOfBirth"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 bg-background border rounded text-foreground focus:outline-none focus:ring-2 focus:ring-accent ${
                      errors.dateOfBirth
                        ? "border-destructive"
                        : "border-border"
                    }`}
                  />
                  {errors.dateOfBirth && (
                    <p className="text-destructive text-xs mt-1 flex gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.dateOfBirth}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="membershipCategory"
                    className="block text-sm font-semibold text-foreground mb-2"
                  >
                    Membership Category *
                  </label>
                  <select
                    id="membershipCategory"
                    name="membershipCategory"
                    value={formData.membershipCategory}
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-background border border-border rounded text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="men">Men's Membership</option>
                    <option value="women">Women's Membership</option>
                    <option value="children">
                      Children's Program (Parent)
                    </option>
                    <option value="organizations">
                      Institutional Partnership
                    </option>
                  </select>
                </div>
              </div>
            )}

            {/* STEP 2: EDUCATION */}
            {currentStep === "education" && (
              <div className="space-y-6">
                <div>
                  <label
                    htmlFor="highestEducation"
                    className="block text-sm font-semibold text-foreground mb-2"
                  >
                    Highest Level of Education *
                  </label>
                  <select
                    id="highestEducation"
                    name="highestEducation"
                    value={formData.highestEducation}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 bg-background border rounded text-foreground focus:outline-none focus:ring-2 focus:ring-accent ${
                      errors.highestEducation
                        ? "border-destructive"
                        : "border-border"
                    }`}
                  >
                    <option value="">Select education level</option>
                    <option value="highschool">High School</option>
                    <option value="associate">Associate's Degree</option>
                    <option value="bachelor">Bachelor's Degree</option>
                    <option value="master">Master's Degree</option>
                    <option value="phd">PhD or Doctorate</option>
                    <option value="professional">
                      Professional Certification
                    </option>
                  </select>
                  {errors.highestEducation && (
                    <p className="text-destructive text-xs mt-1 flex gap-1">
                      <AlertCircle className="w-3 h-3" />{" "}
                      {errors.highestEducation}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="institution"
                    className="block text-sm font-semibold text-foreground mb-2"
                  >
                    Institution Name *
                  </label>
                  <input
                    type="text"
                    id="institution"
                    name="institution"
                    value={formData.institution}
                    onChange={handleChange}
                    placeholder="e.g., Harvard University"
                    className={`w-full px-4 py-2 bg-background border rounded text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent ${
                      errors.institution
                        ? "border-destructive"
                        : "border-border"
                    }`}
                  />
                  {errors.institution && (
                    <p className="text-destructive text-xs mt-1 flex gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.institution}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="fieldOfStudy"
                    className="block text-sm font-semibold text-foreground mb-2"
                  >
                    Field of Study *
                  </label>
                  <input
                    type="text"
                    id="fieldOfStudy"
                    name="fieldOfStudy"
                    value={formData.fieldOfStudy}
                    onChange={handleChange}
                    placeholder="e.g., Business Administration"
                    className={`w-full px-4 py-2 bg-background border rounded text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent ${
                      errors.fieldOfStudy
                        ? "border-destructive"
                        : "border-border"
                    }`}
                  />
                  {errors.fieldOfStudy && (
                    <p className="text-destructive text-xs mt-1 flex gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.fieldOfStudy}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="graduationYear"
                    className="block text-sm font-semibold text-foreground mb-2"
                  >
                    Year of Graduation (or Expected)
                  </label>
                  <input
                    type="number"
                    id="graduationYear"
                    name="graduationYear"
                    value={formData.graduationYear}
                    onChange={handleChange}
                    placeholder="2023"
                    min="1950"
                    max="2100"
                    className="w-full px-4 py-2 bg-background border border-border rounded text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div>
                  <label
                    htmlFor="currentEducationStatus"
                    className="block text-sm font-semibold text-foreground mb-2"
                  >
                    Current Education Status *
                  </label>
                  <select
                    id="currentEducationStatus"
                    name="currentEducationStatus"
                    value={formData.currentEducationStatus}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 bg-background border rounded text-foreground focus:outline-none focus:ring-2 focus:ring-accent ${
                      errors.currentEducationStatus
                        ? "border-destructive"
                        : "border-border"
                    }`}
                  >
                    <option value="">Select status</option>
                    <option value="completed">Completed</option>
                    <option value="pursuing">Currently Pursuing</option>
                    <option value="planning">Planning to Pursue</option>
                  </select>
                  {errors.currentEducationStatus && (
                    <p className="text-destructive text-xs mt-1 flex gap-1">
                      <AlertCircle className="w-3 h-3" />{" "}
                      {errors.currentEducationStatus}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* STEP 3: WORK & FAMILY */}
            {currentStep === "family" && (
              <div className="space-y-6">
                <div>
                  <label
                    htmlFor="workStatus"
                    className="block text-sm font-semibold text-foreground mb-2"
                  >
                    Work Status *
                  </label>
                  <select
                    id="workStatus"
                    name="workStatus"
                    value={formData.workStatus}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 bg-background border rounded text-foreground focus:outline-none focus:ring-2 focus:ring-accent ${
                      errors.workStatus ? "border-destructive" : "border-border"
                    }`}
                  >
                    <option value="employed">Employed</option>
                    <option value="self-employed">Self-Employed</option>
                    <option value="student">Student</option>
                    <option value="retired">Retired</option>
                    <option value="seeking">Seeking Employment</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.workStatus && (
                    <p className="text-destructive text-xs mt-1 flex gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.workStatus}
                    </p>
                  )}
                </div>

                {formData.workStatus === "employed" && (
                  <>
                    <div>
                      <label
                        htmlFor="occupation"
                        className="block text-sm font-semibold text-foreground mb-2"
                      >
                        Occupation *
                      </label>
                      <input
                        type="text"
                        id="occupation"
                        name="occupation"
                        value={formData.occupation}
                        onChange={handleChange}
                        placeholder="e.g., Software Engineer"
                        className={`w-full px-4 py-2 bg-background border rounded text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent ${
                          errors.occupation
                            ? "border-destructive"
                            : "border-border"
                        }`}
                      />
                      {errors.occupation && (
                        <p className="text-destructive text-xs mt-1 flex gap-1">
                          <AlertCircle className="w-3 h-3" />{" "}
                          {errors.occupation}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="company"
                        className="block text-sm font-semibold text-foreground mb-2"
                      >
                        Company Name *
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="e.g., Tech Innovations Inc."
                        className={`w-full px-4 py-2 bg-background border rounded text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent ${
                          errors.company
                            ? "border-destructive"
                            : "border-border"
                        }`}
                      />
                      {errors.company && (
                        <p className="text-destructive text-xs mt-1 flex gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.company}
                        </p>
                      )}
                    </div>
                  </>
                )}

                <div>
                  <label
                    htmlFor="maritalStatus"
                    className="block text-sm font-semibold text-foreground mb-2"
                  >
                    Marital Status
                  </label>
                  <select
                    id="maritalStatus"
                    name="maritalStatus"
                    value={formData.maritalStatus}
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-background border border-border rounded text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="single">Single</option>
                    <option value="married">Married</option>
                    <option value="partnered">In a Relationship</option>
                    <option value="divorced">Divorced</option>
                    <option value="widowed">Widowed</option>
                    <option value="prefer-not">Prefer not to say</option>
                  </select>
                </div>

                {formData.maritalStatus === "married" && (
                  <div className="flex items-center gap-3 p-4 bg-card border border-border rounded">
                    <input
                      type="checkbox"
                      id="spouseEnrollment"
                      name="spouseEnrollmentInterest"
                      checked={formData.spouseEnrollmentInterest}
                      onChange={handleChange}
                      className="w-4 h-4"
                    />
                    <label
                      htmlFor="spouseEnrollment"
                      className="text-sm text-foreground cursor-pointer"
                    >
                      I'm interested in spouse enrollment in our organization
                    </label>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="numChildren"
                    className="block text-sm font-semibold text-foreground mb-2"
                  >
                    Number of Children
                  </label>
                  <select
                    id="numChildren"
                    name="numChildren"
                    value={formData.numChildren}
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-background border border-border rounded text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="0">No children</option>
                    <option value="1">1 child</option>
                    <option value="2">2 children</option>
                    <option value="3">3 children</option>
                    <option value="4">4 or more children</option>
                  </select>
                </div>

                {formData.numChildren !== "0" && (
                  <div className="flex items-center gap-3 p-4 bg-card border border-border rounded">
                    <input
                      type="checkbox"
                      id="childrenEnrollment"
                      name="childrenEnrollmentInterest"
                      checked={formData.childrenEnrollmentInterest}
                      onChange={handleChange}
                      className="w-4 h-4"
                    />
                    <label
                      htmlFor="childrenEnrollment"
                      className="text-sm text-foreground cursor-pointer"
                    >
                      I'm interested in children enrollment in our youth program
                    </label>
                  </div>
                )}
              </div>
            )}

            {/* STEP 4: DOCUMENTS & PERSONAL DETAILS */}
            {currentStep === "documents" && (
              <div className="space-y-6">
                <div className="p-4 bg-card border border-border rounded">
                  <p className="text-sm text-foreground/70">
                    <span className="font-semibold text-foreground">
                      Supporting Documents:
                    </span>{" "}
                    Please upload documents that support the information
                    provided above. Accepted formats: PDF, JPEG, PNG (Max 5MB
                    each).
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="educationDocuments"
                    className="block text-sm font-semibold text-foreground mb-2"
                  >
                    All Academic Certificates (Multiple Uploads) *
                  </label>
                  <p className="text-xs text-foreground/60 mb-3">
                    Upload all your academic certificates (high school diploma,
                    bachelor's, master's, etc.)
                  </p>

                  <div
                    className={`w-full px-4 py-6 border-2 border-dashed rounded flex flex-col items-center justify-center cursor-pointer transition-colors ${
                      errors.educationDocuments
                        ? "border-destructive"
                        : "border-border hover:border-accent"
                    }`}
                  >
                    <input
                      type="file"
                      id="educationDocuments"
                      name="educationDocuments"
                      onChange={handleFileChange}
                      accept="application/pdf,image/jpeg,image/png"
                      className="hidden"
                    />
                    <label
                      htmlFor="educationDocuments"
                      className="cursor-pointer text-center w-full"
                    >
                      <p className="text-foreground/80 mb-1">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-xs text-foreground/50">
                        PDF, JPEG or PNG (Max 5MB per file)
                      </p>
                    </label>
                  </div>

                  {formData.educationDocuments.length > 0 && (
                    <div className="mt-4 space-y-2">
                      <p className="text-sm font-semibold text-foreground">
                        Uploaded Documents ({formData.educationDocuments.length}
                        ):
                      </p>
                      {formData.educationDocuments.map((doc, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 bg-card border border-border rounded"
                        >
                          <span className="text-sm text-foreground truncate">
                            {doc.name}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeEducationDocument(index)}
                            className="text-destructive hover:text-destructive/80 text-sm font-semibold"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {errors.educationDocuments && (
                    <p className="text-destructive text-xs mt-1 flex gap-1">
                      <AlertCircle className="w-3 h-3" />{" "}
                      {errors.educationDocuments}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="identificationDocuments"
                    className="block text-sm font-semibold text-foreground mb-2"
                  >
                    Identification Documents (Multiple Uploads) *
                  </label>
                  <p className="text-xs text-foreground/60 mb-3">
                    Upload your identification documents (national ID, passport,
                    driver's license, etc.)
                  </p>

                  <div
                    className={`w-full px-4 py-6 border-2 border-dashed rounded flex flex-col items-center justify-center cursor-pointer transition-colors ${
                      errors.identificationDocuments
                        ? "border-destructive"
                        : "border-border hover:border-accent"
                    }`}
                  >
                    <input
                      type="file"
                      id="identificationDocuments"
                      name="identificationDocuments"
                      onChange={handleFileChange}
                      accept="application/pdf,image/jpeg,image/png"
                      className="hidden"
                    />
                    <label
                      htmlFor="identificationDocuments"
                      className="cursor-pointer text-center w-full"
                    >
                      <p className="text-foreground/80 mb-1">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-xs text-foreground/50">
                        PDF, JPEG or PNG (Max 5MB per file)
                      </p>
                    </label>
                  </div>

                  {formData.identificationDocuments.length > 0 && (
                    <div className="mt-4 space-y-2">
                      <p className="text-sm font-semibold text-foreground">
                        Uploaded Documents (
                        {formData.identificationDocuments.length}):
                      </p>
                      {formData.identificationDocuments.map((doc, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 bg-card border border-border rounded"
                        >
                          <span className="text-sm text-foreground truncate">
                            {doc.name}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeIdentificationDocument(index)}
                            className="text-destructive hover:text-destructive/80 text-sm font-semibold"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {errors.identificationDocuments && (
                    <p className="text-destructive text-xs mt-1 flex gap-1">
                      <AlertCircle className="w-3 h-3" />{" "}
                      {errors.identificationDocuments}
                    </p>
                  )}
                </div>

                <div className="border-t border-border pt-6">
                  <h3 className="text-lg font-semibold text-foreground mb-4">
                    Additional Personal Information
                  </h3>

                  {/* Family Background */}
                  <div className="space-y-4">
                    <div>
                      <label
                        htmlFor="hasParents"
                        className="block text-sm font-semibold text-foreground mb-2"
                      >
                        Do you have parents or guardians? *
                      </label>
                      <select
                        id="hasParents"
                        name="hasParents"
                        value={formData.hasParents}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 bg-background border rounded text-foreground focus:outline-none focus:ring-2 focus:ring-accent ${
                          errors.hasParents
                            ? "border-destructive"
                            : "border-border"
                        }`}
                      >
                        <option value="">Select an option</option>
                        <option value="both">
                          Both parents/guardians living
                        </option>
                        <option value="single">Single parent/guardian</option>
                        <option value="none">
                          No living parents/guardians
                        </option>
                      </select>
                      {errors.hasParents && (
                        <p className="text-destructive text-xs mt-1 flex gap-1">
                          <AlertCircle className="w-3 h-3" />{" "}
                          {errors.hasParents}
                        </p>
                      )}
                    </div>

                    {formData.hasParents === "both" && (
                      <div>
                        <label
                          htmlFor="parentalStatus"
                          className="block text-sm font-semibold text-foreground mb-2"
                        >
                          Current Status of Parents
                        </label>
                        <select
                          id="parentalStatus"
                          name="parentalStatus"
                          value={formData.parentalStatus}
                          onChange={handleChange}
                          className="w-full px-4 py-2 bg-background border border-border rounded text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                        >
                          <option value="both-living">
                            Both parents living together
                          </option>
                          <option value="separated">
                            Parents separated/divorced
                          </option>
                          <option value="one-deceased">
                            One parent deceased
                          </option>
                        </select>
                      </div>
                    )}

                    {formData.hasParents === "single" && (
                      <div>
                        <label
                          htmlFor="parentalStatus"
                          className="block text-sm font-semibold text-foreground mb-2"
                        >
                          Status of Single Parent/Guardian
                        </label>
                        <select
                          id="parentalStatus"
                          name="parentalStatus"
                          value={formData.parentalStatus}
                          onChange={handleChange}
                          className="w-full px-4 py-2 bg-background border border-border rounded text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                        >
                          <option value="single-parent">
                            Single parent (by choice or circumstance)
                          </option>
                          <option value="other-deceased">
                            Other parent deceased
                          </option>
                          <option value="guardian">Raised by guardian</option>
                        </select>
                      </div>
                    )}
                  </div>

                  {/* Housing Status */}
                  <div className="mt-6">
                    <label
                      htmlFor="housingStatus"
                      className="block text-sm font-semibold text-foreground mb-2"
                    >
                      Housing Status *
                    </label>
                    <select
                      id="housingStatus"
                      name="housingStatus"
                      value={formData.housingStatus}
                      onChange={handleChange}
                      className={`w-full px-4 py-2 bg-background border rounded text-foreground focus:outline-none focus:ring-2 focus:ring-accent ${
                        errors.housingStatus
                          ? "border-destructive"
                          : "border-border"
                      }`}
                    >
                      <option value="">Select housing status</option>
                      <option value="owns">I own my home</option>
                      <option value="rents">I rent my home</option>
                      <option value="with-family">Living with family</option>
                      <option value="other">Other arrangement</option>
                    </select>
                    {errors.housingStatus && (
                      <p className="text-destructive text-xs mt-1 flex gap-1">
                        <AlertCircle className="w-3 h-3" />{" "}
                        {errors.housingStatus}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 5: CHARACTER & VETTING */}
            {currentStep === "vetting" && (
              <div className="space-y-6">
                <div className="p-4 bg-card border border-border rounded">
                  <p className="text-sm text-foreground/70">
                    <span className="font-semibold text-foreground">
                      Personal Profile Assessment:
                    </span>{" "}
                    This section helps us understand your character, values, and
                    alignment with our organization's mission. Your honest
                    responses help us build a community of like-minded
                    individuals committed to growth and excellence.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="backgroundInfo"
                    className="block text-sm font-semibold text-foreground mb-2"
                  >
                    Tell us about your background and life journey *
                  </label>
                  <textarea
                    id="backgroundInfo"
                    name="backgroundInfo"
                    value={formData.backgroundInfo}
                    onChange={handleChange}
                    placeholder="Share your background, key experiences, and what has shaped who you are today..."
                    rows={5}
                    className={`w-full px-4 py-2 bg-background border rounded text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent resize-none ${
                      errors.backgroundInfo
                        ? "border-destructive"
                        : "border-border"
                    }`}
                  />
                  {errors.backgroundInfo && (
                    <p className="text-destructive text-xs mt-1 flex gap-1">
                      <AlertCircle className="w-3 h-3" />{" "}
                      {errors.backgroundInfo}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="motivation"
                    className="block text-sm font-semibold text-foreground mb-2"
                  >
                    What motivates you to join The Deep Sea Brotherhood? *
                  </label>
                  <textarea
                    id="motivation"
                    name="motivation"
                    value={formData.motivation}
                    onChange={handleChange}
                    placeholder="Share your motivations, goals, and what you hope to achieve through membership..."
                    rows={5}
                    className={`w-full px-4 py-2 bg-background border rounded text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent resize-none ${
                      errors.motivation ? "border-destructive" : "border-border"
                    }`}
                  />
                  {errors.motivation && (
                    <p className="text-destructive text-xs mt-1 flex gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.motivation}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="values"
                    className="block text-sm font-semibold text-foreground mb-2"
                  >
                    What are your core values? *
                  </label>
                  <textarea
                    id="values"
                    name="values"
                    value={formData.values}
                    onChange={handleChange}
                    placeholder="Describe your core values, principles, and what matters most to you in life..."
                    rows={5}
                    className={`w-full px-4 py-2 bg-background border rounded text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent resize-none ${
                      errors.values ? "border-destructive" : "border-border"
                    }`}
                  />
                  {errors.values && (
                    <p className="text-destructive text-xs mt-1 flex gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.values}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* STEP 6: REVIEW */}
            {currentStep === "review" && (
              <div className="space-y-6">
                <div className="p-4 bg-accent/10 border border-accent/30 rounded">
                  <p className="text-sm text-foreground">
                    Please review your information below. If you need to make
                    changes, use the back button to return to any section.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <p className="text-xs text-foreground/60 uppercase tracking-wider mb-1">
                      First Name
                    </p>
                    <p className="text-foreground font-semibold">
                      {formData.firstName}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-foreground/60 uppercase tracking-wider mb-1">
                      Last Name
                    </p>
                    <p className="text-foreground font-semibold">
                      {formData.lastName}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-foreground/60 uppercase tracking-wider mb-1">
                      Email
                    </p>
                    <p className="text-foreground font-semibold">
                      {formData.email}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-foreground/60 uppercase tracking-wider mb-1">
                      Phone
                    </p>
                    <p className="text-foreground font-semibold">
                      {formData.phone}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-foreground/60 uppercase tracking-wider mb-1">
                      Date of Birth
                    </p>
                    <p className="text-foreground font-semibold">
                      {formData.dateOfBirth}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-foreground/60 uppercase tracking-wider mb-1">
                      Membership Category
                    </p>
                    <p className="text-foreground font-semibold capitalize">
                      {formData.membershipCategory}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-foreground/60 uppercase tracking-wider mb-1">
                      Highest Education
                    </p>
                    <p className="text-foreground font-semibold capitalize">
                      {formData.highestEducation}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-foreground/60 uppercase tracking-wider mb-1">
                      Institution
                    </p>
                    <p className="text-foreground font-semibold">
                      {formData.institution}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-foreground/60 uppercase tracking-wider mb-1">
                      Field of Study
                    </p>
                    <p className="text-foreground font-semibold">
                      {formData.fieldOfStudy}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-foreground/60 uppercase tracking-wider mb-1">
                      Work Status
                    </p>
                    <p className="text-foreground font-semibold capitalize">
                      {formData.workStatus}
                    </p>
                  </div>
                  {formData.workStatus === "employed" && (
                    <>
                      <div>
                        <p className="text-xs text-foreground/60 uppercase tracking-wider mb-1">
                          Occupation
                        </p>
                        <p className="text-foreground font-semibold">
                          {formData.occupation}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-foreground/60 uppercase tracking-wider mb-1">
                          Company
                        </p>
                        <p className="text-foreground font-semibold">
                          {formData.company}
                        </p>
                      </div>
                    </>
                  )}
                  <div>
                    <p className="text-xs text-foreground/60 uppercase tracking-wider mb-1">
                      Marital Status
                    </p>
                    <p className="text-foreground font-semibold capitalize">
                      {formData.maritalStatus}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-foreground/60 uppercase tracking-wider mb-1">
                      Number of Children
                    </p>
                    <p className="text-foreground font-semibold">
                      {formData.numChildren}
                    </p>
                  </div>
                </div>

                <div className="border-t border-border pt-6 space-y-4">
                  <div>
                    <p className="text-xs text-foreground/60 uppercase tracking-wider mb-2">
                      Documents Submitted
                    </p>
                    <div className="space-y-2">
                      <p className="text-foreground text-sm">
                        <span className="font-semibold">
                          Academic Certificates:
                        </span>{" "}
                        {formData.educationDocuments.length > 0
                          ? `${formData.educationDocuments.length} document(s) submitted`
                          : "Not submitted"}
                      </p>
                      {formData.educationDocuments.length > 0 && (
                        <ul className="list-disc list-inside text-foreground text-sm ml-2 space-y-1">
                          {formData.educationDocuments.map((doc, index) => (
                            <li key={index} className="text-foreground/80">
                              {doc.name}
                            </li>
                          ))}
                        </ul>
                      )}
                      <p className="text-foreground text-sm">
                        <span className="font-semibold">
                          Identification Documents:
                        </span>{" "}
                        {formData.identificationDocuments.length > 0
                          ? `${formData.identificationDocuments.length} document(s) submitted`
                          : "Not submitted"}
                      </p>
                      {formData.identificationDocuments.length > 0 && (
                        <ul className="list-disc list-inside text-foreground text-sm ml-2 space-y-1">
                          {formData.identificationDocuments.map(
                            (doc, index) => (
                              <li key={index} className="text-foreground/80">
                                {doc.name}
                              </li>
                            )
                          )}
                        </ul>
                      )}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-foreground/60 uppercase tracking-wider mb-2">
                      Family Background
                    </p>
                    <p className="text-foreground text-sm">
                      <span className="font-semibold">Parental Status:</span>{" "}
                      {formData.hasParents}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-foreground/60 uppercase tracking-wider mb-2">
                      Housing Information
                    </p>
                    <p className="text-foreground text-sm">
                      <span className="font-semibold">Housing Status:</span>{" "}
                      {formData.housingStatus}
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-card border border-border rounded">
                  <p className="text-xs text-foreground/70">
                    By submitting this questionnaire, you confirm that all
                    information provided is accurate and true to the best of
                    your knowledge.
                  </p>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between gap-4 mt-8 pt-6 border-t border-border">
              <Button
                onClick={handlePrev}
                variant="outline"
                disabled={currentStep === "basic"}
                className="flex items-center gap-2 bg-transparent"
              >
                <ChevronLeft size={16} /> Back
              </Button>

              {currentStep !== "review" ? (
                <Button
                  onClick={handleNext}
                  className="flex items-center gap-2"
                >
                  Next <ChevronRight size={16} />
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  className="flex items-center gap-2 bg-accent text-accent-foreground"
                >
                  <Check size={16} /> Submit Application
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
