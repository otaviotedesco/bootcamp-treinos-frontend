import { BicepsFlexed, Ruler, User, Weight } from "lucide-react";

import { BottomNav } from "@/app/_components/bottom-nav";
import { BrandWordmark } from "@/app/_components/brand-wordmark";
import { StatCard } from "@/app/_components/stat-card";
import { requireOnboardedUser } from "@/app/_lib/require-onboarded-user";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { SignOutButton } from "./_components/sign-out-button";

const getInitials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

const ProfilePage = async () => {
  const { user, trainData } = await requireOnboardedUser();
  const weightInKilograms = (trainData.weightInGrams / 1000).toLocaleString(
    "pt-BR",
    { maximumFractionDigits: 1 },
  );
  const bodyFatPercentage = Math.round(trainData.bodyFatPercentage * 100);

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col pb-32">
      <header className="flex h-14 items-center p-5">
        <BrandWordmark />
      </header>

      <section className="flex flex-col items-center gap-5 p-5">
        <div className="flex w-full items-center gap-3">
          <Avatar className="size-[52px]">
            {user.image && <AvatarImage src={user.image} alt={user.name} />}
            <AvatarFallback className="bg-primary-subtle font-semibold text-primary">
              {getInitials(user.name)}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col gap-1.5">
            <p className="text-lg leading-[1.05] font-semibold">{user.name}</p>
            <p className="text-sm leading-[1.15] text-foreground/70">
              {user.email}
            </p>
          </div>
        </div>

        <div className="grid w-full grid-cols-2 gap-3">
          <StatCard icon={Weight} value={weightInKilograms} label="KG" />
          <StatCard
            icon={Ruler}
            value={trainData.heightInCentimeters.toString()}
            label="CM"
          />
          <StatCard
            icon={BicepsFlexed}
            value={`${bodyFatPercentage}%`}
            label="GC"
          />
          <StatCard icon={User} value={trainData.age.toString()} label="ANOS" />
        </div>

        <SignOutButton />
      </section>

      <BottomNav activeItem="profile" />
    </main>
  );
};

export default ProfilePage;
