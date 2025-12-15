import { Check } from "lucide-react";

// Định nghĩa type trực tiếp trong file này để đơn giản
interface PremiumPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  isPopular?: boolean;
  buttonText: string;
}

interface PremiumCardProps {
  plan: PremiumPlan;
  onSubscribe?: (plan: PremiumPlan) => void;
}

export const PremiumCard = ({ plan, onSubscribe }: PremiumCardProps) => {
  const handleButtonClick = () => {
    if (plan.id === "free") {
      // Do nothing for free plan
      return;
    }
    if (onSubscribe) {
      onSubscribe(plan);
    }
  };

  return (
    <div
      className={`relative rounded-lg p-6 border transition-all duration-300 hover:scale-105 ${
        plan.isPopular
          ? "bg-[#3bc8e7]/10 border-[#3bc8e7] border-2"
          : "bg-white/5 border-white/10 border"
      }`}
    >
      {/* Popular Badge */}
      {plan.isPopular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 px-4 py-1 rounded-full text-xs uppercase tracking-wider bg-[#3bc8e7] text-[#1b2039] font-josefin font-semibold">
          Most Popular
        </div>
      )}

      {/* Plan Name */}
      <h3 className="text-xl mb-2 text-white font-josefin font-semibold">
        {plan.name}
      </h3>

      {/* Description */}
      <p className="text-sm mb-4 text-white/70 font-josefin">
        {plan.description}
      </p>

      {/* Price */}
      <div className="mb-6">
        <div className="flex items-baseline gap-1">
          <span className="text-4xl text-[#3bc8e7] font-josefin font-semibold">
            {plan.price}
          </span>
          <span className="text-base text-white/70 font-josefin">
            {plan.period}
          </span>
        </div>
      </div>

      {/* Features List */}
      <ul className="space-y-3 mb-6">
        {plan.features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <Check className="w-5 h-5 shrink-0 mt-0.5 text-[#3bc8e7]" />
            <span className="text-sm text-white/90 font-josefin">
              {feature}
            </span>
          </li>
        ))}
      </ul>

      {/* CTA Button */}
      <button
        onClick={handleButtonClick}
        disabled={plan.id === "free"}
        className={`w-full py-3 rounded-full transition-all duration-300 hover:shadow-lg font-josefin font-semibold ${
          plan.id === "free"
            ? "bg-gray-500/20 text-gray-400 cursor-not-allowed"
            : plan.isPopular
            ? "bg-[#3bc8e7] text-[#1b2039] hover:bg-[#2eb3cd]"
            : "bg-transparent text-[#3bc8e7] border border-[#3bc8e7] hover:bg-[#3bc8e7]/10"
        }`}
      >
        {plan.buttonText}
      </button>
    </div>
  );
};

// Component chính để sử dụng như DownloadSection
const mockPlans: PremiumPlan[] = [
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

// Component wrapper để hiển thị grid
export default function PremiumSection() {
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
        {mockPlans.map((plan) => (
          <PremiumCard key={plan.id} plan={plan} />
        ))}
      </div>

      {/* Terms */}
      <p className="mt-8 text-xs text-center text-white/50 font-['Josefin_Sans']">
        Terms and conditions apply. Premium is not available in all markets.
      </p>
    </div>
  );
}