import { X, CreditCard, User, Mail, Phone, Calendar } from "lucide-react";
import { useState } from "react";
import type { PremiumPlan } from "../../types/Premium";
import Error from "../../alert/Erorr";
import Success from "../../alert/Success";
import { sendSubscriptionEmail, calculateEndDate, formatDate, generateSubscriptionId } from "../../api/Email.api";

interface PremiumSubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan: PremiumPlan;
}

export function PremiumSubscriptionModal({
  isOpen,
  onClose,
  plan,
}: PremiumSubscriptionModalProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    nameOnCard: "",
  });
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const validateForm = (): string | null => {
    if (!formData.fullName.trim()) return "Họ và tên không được bỏ trống!";
    
    if (!formData.email) return "Email không được bỏ trống!";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(formData.email)) return "Email không đúng định dạng!";

    if (!formData.phone) return "Số điện thoại không được bỏ trống!";
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(formData.phone)) return "Số điện thoại phải có 10 số!";

    if (!formData.cardNumber) return "Số thẻ không được bỏ trống!";
    const cardRegex = /^[0-9]{16}$/;
    if (!cardRegex.test(formData.cardNumber.replace(/\s/g, ""))) return "Số thẻ phải có 16 số!";

    if (!formData.expiryDate) return "Ngày hết hạn không được bỏ trống!";
    const expiryRegex = /^(0[1-9]|1[0-2])\/([0-9]{2})$/;
    if (!expiryRegex.test(formData.expiryDate)) return "Ngày hết hạn phải có định dạng MM/YY!";

    if (!formData.cvv) return "CVV không được bỏ trống!";
    const cvvRegex = /^[0-9]{3}$/;
    if (!cvvRegex.test(formData.cvv)) return "CVV phải có 3 số!";

    if (!formData.nameOnCard.trim()) return "Tên trên thẻ không được bỏ trống!";

    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const error = validateForm();
    if (error) {
      setErrorMsg(error);
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Calculate subscription dates
      const startDate = new Date();
      const endDate = calculateEndDate(plan, startDate);
      const subscriptionId = generateSubscriptionId();

      // Prepare email data
      const emailData = {
        userInfo: formData,
        plan: plan,
        startDate: formatDate(startDate),
        endDate: formatDate(endDate),
        subscriptionId: subscriptionId
      };

      // Send subscription email
      const emailSent = await sendSubscriptionEmail(emailData);
      
      if (emailSent) {
        setSuccessMsg(`Đăng ký gói ${plan.name} thành công! Email xác nhận đã được gửi đến ${formData.email}`);
        
        // Reset form after successful submission
        setTimeout(() => {
          setSuccessMsg("");
          onClose();
          setFormData({
            fullName: "",
            email: "",
            phone: "",
            cardNumber: "",
            expiryDate: "",
            cvv: "",
            nameOnCard: "",
          });
        }, 3000);
      } else {
        setErrorMsg("Đăng ký thành công nhưng gửi email thất bại. Vui lòng liên hệ support!");
      }
    } catch (error) {
      console.error("Subscription error:", error);
      setErrorMsg("Có lỗi xảy ra khi đăng ký. Vui lòng thử lại!");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    if (name === "cardNumber") {
      const formatted = value.replace(/\s/g, "").replace(/(.{4})/g, "$1 ").trim();
      setFormData((prev) => ({ ...prev, [name]: formatted }));
    }
    else if (name === "expiryDate") {
      const formatted = value.replace(/\D/g, "").replace(/(\d{2})(\d)/, "$1/$2").slice(0, 5);
      setFormData((prev) => ({ ...prev, [name]: formatted }));
    }
    else if (name === "phone" || name === "cvv") {
      const numbersOnly = value.replace(/\D/g, "");
      if ((name === "phone" && numbersOnly.length <= 10) || 
          (name === "cvv" && numbersOnly.length <= 3)) {
        setFormData((prev) => ({ ...prev, [name]: numbersOnly }));
      }
    }
    else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    
    if (errorMsg) setErrorMsg("");
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      {errorMsg && <Error errortext={errorMsg} />}
      {successMsg && <Success successtext={successMsg} />}

      <div className="bg-[#1b2039] border border-white/10 rounded-xl w-full max-w-sm">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <div>
            <h2 className="text-lg font-['Josefin_Sans'] font-semibold text-white">
              Đăng ký {plan.name}
            </h2>
            <p className="text-xs text-white/70 font-['Josefin_Sans']">
              {plan.price}{plan.period}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-white/5 transition-colors text-white/70 hover:text-white"
            disabled={isSubmitting}
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-3">
          {/* Personal Information */}
          <div className="space-y-2">
            <h3 className="text-xs font-['Josefin_Sans'] font-semibold text-[#3bc8e7] uppercase tracking-wider">
              Thông tin cá nhân
            </h3>
            
            <div className="relative">
              <User className="absolute left-2.5 top-1/2 transform -translate-y-1/2 text-white/40" size={16} />
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Họ và tên"
                disabled={isSubmitting}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-8 py-2.5 text-sm text-white placeholder-white/50 focus:outline-none focus:border-[#3bc8e7] transition-colors font-['Josefin_Sans'] disabled:opacity-50"
              />
            </div>

            <div className="relative">
              <Mail className="absolute left-2.5 top-1/2 transform -translate-y-1/2 text-white/40" size={16} />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                disabled={isSubmitting}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-8 py-2.5 text-sm text-white placeholder-white/50 focus:outline-none focus:border-[#3bc8e7] transition-colors font-['Josefin_Sans'] disabled:opacity-50"
              />
            </div>

            <div className="relative">
              <Phone className="absolute left-2.5 top-1/2 transform -translate-y-1/2 text-white/40" size={16} />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Số điện thoại"
                disabled={isSubmitting}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-8 py-2.5 text-sm text-white placeholder-white/50 focus:outline-none focus:border-[#3bc8e7] transition-colors font-['Josefin_Sans'] disabled:opacity-50"
              />
            </div>
          </div>

          {/* Payment Information */}
          <div className="space-y-2">
            <h3 className="text-xs font-['Josefin_Sans'] font-semibold text-[#3bc8e7] uppercase tracking-wider">
              Thông tin thanh toán
            </h3>
            
            <div className="relative">
              <CreditCard className="absolute left-2.5 top-1/2 transform -translate-y-1/2 text-white/40" size={16} />
              <input
                type="text"
                name="cardNumber"
                value={formData.cardNumber}
                onChange={handleChange}
                placeholder="1234 5678 9012 3456"
                maxLength={19}
                disabled={isSubmitting}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-8 py-2.5 text-sm text-white placeholder-white/50 focus:outline-none focus:border-[#3bc8e7] transition-colors font-['Josefin_Sans'] font-mono disabled:opacity-50"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="relative">
                <Calendar className="absolute left-2.5 top-1/2 transform -translate-y-1/2 text-white/40" size={16} />
                <input
                  type="text"
                  name="expiryDate"
                  value={formData.expiryDate}
                  onChange={handleChange}
                  placeholder="MM/YY"
                  maxLength={5}
                  disabled={isSubmitting}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-8 py-2.5 text-sm text-white placeholder-white/50 focus:outline-none focus:border-[#3bc8e7] transition-colors font-['Josefin_Sans'] font-mono disabled:opacity-50"
                />
              </div>
              
              <input
                type="text"
                name="cvv"
                value={formData.cvv}
                onChange={handleChange}
                placeholder="CVV"
                maxLength={3}
                disabled={isSubmitting}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white placeholder-white/50 focus:outline-none focus:border-[#3bc8e7] transition-colors font-['Josefin_Sans'] font-mono disabled:opacity-50"
              />
            </div>

            <div className="relative">
              <User className="absolute left-2.5 top-1/2 transform -translate-y-1/2 text-white/40" size={16} />
              <input
                type="text"
                name="nameOnCard"
                value={formData.nameOnCard}
                onChange={handleChange}
                placeholder="Tên trên thẻ"
                disabled={isSubmitting}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-8 py-2.5 text-sm text-white placeholder-white/50 focus:outline-none focus:border-[#3bc8e7] transition-colors font-['Josefin_Sans'] disabled:opacity-50"
              />
            </div>
          </div>

          {/* Plan Summary */}
          <div className="bg-[#3bc8e7]/10 border border-[#3bc8e7]/20 rounded-lg p-3">
            <h4 className="text-xs font-['Josefin_Sans'] font-semibold text-[#3bc8e7] mb-1">
              Tóm tắt gói đăng ký
            </h4>
            <div className="flex justify-between items-center">
              <span className="text-sm text-white font-['Josefin_Sans']">{plan.name}</span>
              <span className="text-sm text-[#3bc8e7] font-['Josefin_Sans'] font-semibold">
                {plan.price}{plan.period}
              </span>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-2.5 rounded-full text-sm font-['Josefin_Sans'] font-semibold transition-colors ${
              isSubmitting 
                ? "bg-gray-500 text-gray-300 cursor-not-allowed" 
                : "bg-[#3bc8e7] text-[#1b2039] hover:bg-[#2eb3cd]"
            }`}
          >
            {isSubmitting ? "Đang gửi email..." : "Xác nhận đăng ký"}
          </button>

          {/* Terms */}
          <p className="text-xs text-white/50 text-center font-['Josefin_Sans'] leading-tight">
            Bằng việc đăng ký, bạn đồng ý với{" "}
            <span className="text-[#3bc8e7] cursor-pointer hover:underline">
              Điều khoản
            </span>{" "}
            và{" "}
            <span className="text-[#3bc8e7] cursor-pointer hover:underline">
              Chính sách
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}