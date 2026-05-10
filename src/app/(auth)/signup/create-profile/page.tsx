import { Metadata } from "next";
import { ProfileWizard } from "@/components/auth/ProfileWizard";

export const metadata: Metadata = {
  title: "Create Profile",
  description: "Complete your profile to find your perfect match",
};

export default function CreateProfilePage() {
  return (
    <div className="w-full">
      <div className="text-center space-y-2 mb-8">
        <h1 className="text-3xl font-display text-kumkum">
          Tell us about yourself
        </h1>
        <p className="text-muted-foreground">
          This will take only 5 minutes
        </p>
      </div>
      <ProfileWizard />
    </div>
  );
}
