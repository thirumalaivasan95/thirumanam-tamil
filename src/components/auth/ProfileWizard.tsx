"use client";

import React, { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { profileWizardSchema, type ProfileWizardFormData } from "@/lib/validations/profile";
import { useRouter } from "next/navigation";

// Enums would usually be imported from @prisma/client, 
// using arrays for options here to simplify the UI
const RELIGIONS = ["HINDU", "CHRISTIAN", "MUSLIM", "JAIN", "SIKH", "OTHERS"];
const COMMUNITIES = ["BRAHMIN_IYER", "BRAHMIN_IYENGAR", "MUDALIAR", "GOUNDER_KONGU", "NADAR", "NAIDU", "CHETTIAR_NATTUKOTAI", "PILLAI", "VELLALAR", "THEVAR_MUKKULATHOR"];
const EDUCATIONS = ["BACHELOR_ENGINEERING", "BACHELOR_ARTS", "MASTER_BUSINESS_ADMIN", "DOCTORATE_PHD"];
const OCCUPATIONS = ["IT_SOFTWARE", "DOCTOR", "ENGINEER", "BUSINESS_OWNER", "PRIVATE_EMPLOYEE", "GOVERNMENT_EMPLOYEE"];

const steps = [
  "Basic Information",
  "Religion & Community",
  "Location",
  "Education & Career",
  "Physical Appearance",
  "Lifestyle & Family",
  "Partner Preferences",
];

export function ProfileWizard() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const methods = useForm<ProfileWizardFormData>({
    resolver: zodResolver(profileWizardSchema),
    mode: "onChange",
    defaultValues: {
      nativeLanguage: "Tamil",
      country: "India",
      showLocationOnMap: true,
      physicalDisability: false,
      smoking: "NEVER",
      drinking: "NEVER",
    },
  });

  const { handleSubmit, trigger, formState: { errors } } = methods;

  const nextStep = async () => {
    // Validate current step fields before moving on
    // A simplified validation logic: just try to validate the whole form 
    // and let users advance, or specify fields per step.
    // For production, we'd list fields for each step and call `trigger([...fields])`.
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const onSubmit = async (data: ProfileWizardFormData) => {
    setIsSubmitting(true);
    try {
      // API call to /api/profiles
      console.log("Submitting profile:", data);
      await new Promise((resolve) => setTimeout(resolve, 1500));
      router.push("/dashboard");
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto animate-fade-in">
      <div className="mb-8">
        <h2 className="text-2xl font-display font-bold text-foreground">
          Step {currentStep + 1} of {steps.length}: {steps[currentStep]}
        </h2>
        
        {/* Progress Bar */}
        <div className="w-full bg-gray-100 h-2 rounded-full mt-4 overflow-hidden">
          <div 
            className="bg-kumkum h-full transition-all duration-300 ease-in-out"
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>

      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          
          {currentStep === 0 && (
            <div className="space-y-4 animate-slide-up">
              <div className="space-y-2">
                <label className="text-sm font-medium">Creating Profile For</label>
                <select {...methods.register("creatingFor")} className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:border-kumkum">
                  <option value="SELF">Myself</option>
                  <option value="SON">Son</option>
                  <option value="DAUGHTER">Daughter</option>
                  <option value="BROTHER">Brother</option>
                  <option value="SISTER">Sister</option>
                  <option value="RELATIVE">Relative</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">First Name</label>
                  <input {...methods.register("firstName")} className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:border-kumkum" />
                  {errors.firstName && <p className="text-xs text-destructive">{errors.firstName.message}</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Last Name</label>
                  <input {...methods.register("lastName")} className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:border-kumkum" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Gender</label>
                  <select {...methods.register("gender")} className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:border-kumkum">
                    <option value="">Select Gender</option>
                    <option value="MALE">Male</option>
                    <option value="FEMALE">Female</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Date of Birth</label>
                  <input type="date" {...methods.register("dateOfBirth", { valueAsDate: true })} className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:border-kumkum" />
                </div>
              </div>
            </div>
          )}

          {currentStep === 1 && (
            <div className="space-y-4 animate-slide-up">
              <div className="space-y-2">
                <label className="text-sm font-medium">Religion</label>
                <select {...methods.register("religion")} className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:border-kumkum">
                  <option value="">Select Religion</option>
                  {RELIGIONS.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Community</label>
                <select {...methods.register("community")} className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:border-kumkum">
                  <option value="">Select Community</option>
                  {COMMUNITIES.map(c => <option key={c} value={c}>{c.replace(/_/g, ' ')}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Sub-Caste (Optional)</label>
                <input {...methods.register("subCaste")} className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:border-kumkum" />
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-4 animate-slide-up">
               <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">State</label>
                  <input {...methods.register("state")} className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:border-kumkum" placeholder="e.g. Tamil Nadu" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">District</label>
                  <input {...methods.register("district")} className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:border-kumkum" placeholder="e.g. Chennai" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">City</label>
                <input {...methods.register("city")} className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:border-kumkum" />
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-4 animate-slide-up">
              <div className="space-y-2">
                <label className="text-sm font-medium">Highest Education</label>
                <select {...methods.register("education")} className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:border-kumkum">
                  <option value="">Select Education</option>
                  {EDUCATIONS.map(e => <option key={e} value={e}>{e.replace(/_/g, ' ')}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Occupation</label>
                <select {...methods.register("occupation")} className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:border-kumkum">
                  <option value="">Select Occupation</option>
                  {OCCUPATIONS.map(o => <option key={o} value={o}>{o.replace(/_/g, ' ')}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Annual Income (LPA)</label>
                <input type="number" {...methods.register("annualIncomeLPA", { valueAsNumber: true })} className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:border-kumkum" />
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-4 animate-slide-up">
              <div className="space-y-2">
                <label className="text-sm font-medium">Height (cm)</label>
                <input type="number" {...methods.register("heightCm", { valueAsNumber: true })} className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:border-kumkum" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Body Type</label>
                <select {...methods.register("bodyType")} className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:border-kumkum">
                  <option value="SLIM">Slim</option>
                  <option value="AVERAGE">Average</option>
                  <option value="ATHLETIC">Athletic</option>
                  <option value="HEAVY">Heavy</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Complexion</label>
                <select {...methods.register("complexion")} className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:border-kumkum">
                  <option value="VERY_FAIR">Very Fair</option>
                  <option value="FAIR">Fair</option>
                  <option value="WHEAT">Wheat</option>
                  <option value="DARK">Dark</option>
                </select>
              </div>
            </div>
          )}

          {currentStep === 5 && (
            <div className="space-y-4 animate-slide-up">
              <div className="space-y-2">
                <label className="text-sm font-medium">Marital Status</label>
                <select {...methods.register("maritalStatus")} className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:border-kumkum">
                  <option value="NEVER_MARRIED">Never Married</option>
                  <option value="DIVORCED">Divorced</option>
                  <option value="WIDOWED">Widowed</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Smoking</label>
                  <select {...methods.register("smoking")} className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:border-kumkum">
                    <option value="NEVER">Never</option>
                    <option value="SOCIALLY">Socially</option>
                    <option value="REGULARLY">Regularly</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Drinking</label>
                  <select {...methods.register("drinking")} className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:border-kumkum">
                    <option value="NEVER">Never</option>
                    <option value="SOCIALLY">Socially</option>
                    <option value="REGULARLY">Regularly</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {currentStep === 6 && (
            <div className="space-y-4 animate-slide-up">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Partner Age Min</label>
                  <input type="number" {...methods.register("preferredAgeMin", { valueAsNumber: true })} className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:border-kumkum" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Partner Age Max</label>
                  <input type="number" {...methods.register("preferredAgeMax", { valueAsNumber: true })} className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:border-kumkum" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Partner Expectations (Optional)</label>
                <textarea {...methods.register("partnerExpectations")} className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:border-kumkum" rows={4} />
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-6 border-t border-gray-100">
            <button
              type="button"
              onClick={prevStep}
              disabled={currentStep === 0 || isSubmitting}
              className="px-6 py-2.5 rounded-xl font-medium text-foreground border border-gray-200 hover:bg-gray-50 transition-colors disabled:opacity-50"
            >
              Back
            </button>

            {currentStep < steps.length - 1 ? (
              <button
                type="button"
                onClick={nextStep}
                className="px-6 py-2.5 rounded-xl font-medium text-white bg-kumkum hover:bg-kumkum-600 shadow-card transition-all"
              >
                Continue
              </button>
            ) : (
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2.5 rounded-xl font-medium text-white bg-turmeric-dark hover:bg-turmeric shadow-card transition-all disabled:opacity-70"
              >
                {isSubmitting ? "Saving..." : "Create Profile"}
              </button>
            )}
          </div>
        </form>
      </FormProvider>
    </div>
  );
}
