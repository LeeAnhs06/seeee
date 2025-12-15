import { useState } from "react";
import type { PremiumPlan } from "../../types/Premium";
import { PremiumCard } from "../common/PremiumCard";
import { PremiumSubscriptionModal } from "../forms/PremiumSubModal";

const premiumPlans: PremiumPlan[] = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    period: "/month",
    description: "Listen to music for free with ads",
    features: [
      "Ad-supported music listening",
      "Play any song on mobile, tablet, and computer",
      "Create and share playlists",
      "Discover new music with personalized recommendations",
    ],
    buttonText: "Current Plan",
  },
  {
    id: "premium",
    name: "Premium",
    price: "$9.99",
    period: "/month",
    description: "Perfect for individual music lovers",
    features: [
      "Ad-free music listening",
      "Download to listen offline",
      "Play songs in any order",
      "High audio quality",
      "Listen with friends in real-time",
      "Organize queue",
    ],
    buttonText: "Get Premium",
  },
  {
    id: "pro",
    name: "Pro",
    price: "$14.99",
    period: "/month",
    description: "Best value for serious music enthusiasts",
    features: [
      "All Premium features",
      "Ultra HD audio quality",
      "Unlimited skips",
      "Priority customer support",
      "Exclusive content access",
      "Advanced audio settings",
      "Early access to new features",
    ],
    isPopular: true,
    buttonText: "Get Pro",
  },
  {
    id: "student",
    name: "Student",
    price: "$4.99",
    period: "/month",
    description: "Special discount for eligible students",
    features: [
      "All Premium features",
      "Special student discount",
      "Ad-free music listening",
      "Download to listen offline",
      "Play songs in any order",
      "High audio quality",
    ],
    buttonText: "Get Student Plan",
  },
];

export default function PremiumPage() {
  const [selectedPlan, setSelectedPlan] = useState<PremiumPlan | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubscribe = (plan: PremiumPlan) => {
    setSelectedPlan(plan);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedPlan(null);
  };

  return (
    <div className="w-full px-4 md:px-8 py-8 max-w-7xl mx-auto">
      {/* Header Section - giống DownloadSection */}
      <div className="flex flex-col gap-1 items-start mb-8">
        <h1 className="font-['Josefin_Sans'] text-[#3bc8e7] text-lg md:text-xl capitalize">
          Premium Plans
        </h1>
        <div className="h-px w-10 bg-[#3bc8e7]" />
      </div>

      {/* Premium Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {premiumPlans.map((plan) => (
          <PremiumCard key={plan.id} plan={plan} onSubscribe={handleSubscribe} />
        ))}
      </div>

      {/* Terms */}
      <p className="mt-8 text-xs text-center text-white/50 font-['Josefin_Sans']">
        Terms and conditions apply. Premium is not available in all markets.
      </p>

      {/* Premium Subscription Modal */}
      {selectedPlan && (
        <PremiumSubscriptionModal
          isOpen={isModalOpen}
          onClose={closeModal}
          plan={selectedPlan}
        />
      )}
    </div>
  );
}