import { X, User, Mail, Lock } from "lucide-react";
import { useState } from "react";
import headphonesImg from "../../assets/headphonesImg.png";
import type { person } from "../../types/user";
import Erorr from "../../alert/Erorr";
import Success2 from "../../alert/Success";
interface RegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToLogin: () => void;
  userData: person[];
  addUser: (data: person) => void;
}

export function RegisterModal({
  isOpen,
  onClose,
  onSwitchToLogin,
  userData,
  addUser,
}: RegisterModalProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [Error, setError] = useState<string>("");
  const [Success, setSuccess] = useState<string>("");
  if (!isOpen) return null;
  const validateForm = (
    email: string,
    password: string,
    username: string,
    confirmPassword: string
  ) => {
    if (!email?.trim()) return "Email không được bỏ trống!";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(email)) return "Email không đúng định dạng!";

    if (!email.endsWith("@gmail.com"))
      return "Email phải là Gmail!";

    if (!username?.trim()) return "Họ và tên không được bỏ trống!";

    if (!password) return "Password không được bỏ trống!";

    const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!passRegex.test(password))
      return "Password không hợp lệ (VD: Abc12345)";

    if (password !== confirmPassword) return "Xác nhận mật khẩu không khớp!";

    const checkEmail = userData.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );
    if (checkEmail) return "Email đã tồn tại!";
    return "";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const error = validateForm(
      formData.email,
      formData.password,
      formData.fullName,
      formData.confirmPassword
    );

    if (error) {
      setError(error);
      return;
    }
    const newUser: person = {
      id: Math.floor(Math.random()*100000),
      name: formData.fullName,
      email: formData.email,
      password: formData.password,
      status: true,
      role: "user",
      subscription: "Free",
    };
    addUser(newUser);
    setFormData({
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
    setSuccess("Đăng ký Thành Công !!!");
    setTimeout(() => {
      localStorage.removeItem("email");
    localStorage.removeItem("password");
    localStorage.removeItem("Email");
    },500);
    setTimeout(() => {
      onClose();
      onSwitchToLogin();
      setSuccess("");
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError("");
    setSuccess("");
  };

  return (
    <>
      {Error !== "" ? <Erorr errortext={Error}></Erorr> : <></>}
      {Success !== "" ? <Success2 successtext={Success}></Success2> : <></>}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        />
        <div className="relative bg-gradient-to-l from-[#39c6e5] to-[#21a8c5] rounded-[24px] w-full max-w-[500px] lg:max-w-[1100px] lg:h-[550px] h-auto shadow-2xl overflow-hidden">
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-10 text-white/80 hover:text-white transition-colors"
          >
            <X size={28} />
          </button>

          <div
            className="absolute left-[60px] overflow-clip size-[380px] top-1/2 translate-y-[-50%] hidden lg:block"
            data-name="headphones 1"
          >
            <img
              src={headphonesImg}
              alt="Headphones"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="lg:absolute lg:left-[480px] lg:top-1/2 lg:translate-y-[-50%] lg:w-[540px] relative w-full px-6 py-12 sm:px-12 sm:py-16">
            <div className="content-stretch flex flex-col gap-[24px] items-center">
              <div className="flex flex-col font-['Josefin_Sans'] justify-center text-[36px] md:text-[42px] text-center text-white">
                <p>Register / Sign Up</p>
              </div>
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-[18px] items-center w-full"
              >
                <div className="bg-white h-[40px] rounded-[5px] w-full">
                  <div className="flex items-center h-full px-[20px]">
                    <input
                      type="text"
                      name="fullName"
                      placeholder="Enter Your Name"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="flex-1 text-[#6c757d] text-[16px] bg-transparent outline-none"
                    />
                    <User
                      size={20}
                      className="text-[#6C757D]"
                      strokeWidth={1.5}
                    />
                  </div>
                </div>
                <div className="bg-white h-[40px] rounded-[5px] w-full">
                  <div className="flex items-center h-full px-[20px]">
                    <input
                      type="email"
                      name="email"
                      placeholder="Enter Your Email"
                      value={formData.email}
                      onChange={handleChange}
                      className="flex-1 text-[#6c757d] text-[16px] bg-transparent outline-none"
                    />
                    <Mail
                      size={20}
                      className="text-[#6C757D]"
                      strokeWidth={1.5}
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="bg-white h-[40px] rounded-[5px] w-full">
                  <div className="flex items-center h-full px-[20px]">
                    <input
                      type="password"
                      name="password"
                      placeholder="Enter Password"
                      value={formData.password}
                      onChange={handleChange}
                      className="flex-1 text-[#6c757d] text-[16px] bg-transparent outline-none"
                    />
                    <Lock
                      size={20}
                      className="text-[#6C757D]"
                      strokeWidth={1.5}
                    />
                  </div>
                </div>
                <div className="bg-white h-[40px] rounded-[5px] w-full">
                  <div className="flex items-center h-full px-[20px]">
                    <input
                      type="password"
                      name="confirmPassword"
                      placeholder="Confirm Password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className="flex-1 text-[#6c757d] text-[16px] bg-transparent outline-none"
                    />
                    <Lock
                      size={20}
                      className="text-[#6C757D]"
                      strokeWidth={1.5}
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="h-[48px] max-w-[150px] w-full rounded-[24px] border border-white hover:bg-white/10 text-white"
                >
                  Register Now
                </button>
                <button
                  type="button"
                  onClick={onSwitchToLogin}
                  className="text-white hover:underline mt-2"
                >
                  Already Have An Account? Login Here
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
