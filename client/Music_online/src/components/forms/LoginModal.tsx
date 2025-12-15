/* eslint-disable react-hooks/set-state-in-effect */
import { X, Mail, Lock } from "lucide-react";
import { useEffect, useState } from "react";
import headphonesImg from "../../assets/headphonesImg.png";
import type { person } from "../../types/user";
import { useNavigate } from "react-router-dom";
import Error from "../../alert/Erorr";
interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToRegister: () => void;
  userData: person[];
  onlogin:(Email:string)=>void
}

export function LoginModal({
  isOpen,
  onClose,
  onSwitchToRegister,
  userData,
  onlogin
}: LoginModalProps) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    keepSignedIn: false,
  });
  const [errorMsg, setErrorMsg] = useState("");
  const nav = useNavigate();
  useEffect(() => {
    const email = localStorage.getItem("email");
    const password = localStorage.getItem("password");
    if (email && password) {
      setFormData({
        email,
        password,
        keepSignedIn: true,
      });
    }else{
      localStorage.clear()
    }
  }, [isOpen]);
  if (!isOpen) return null;
  const validateform = (email: string, password: string): string | null => {
    if (!email) return "Email không được bỏ trống!";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(email)) return "Email không đúng định dạng!";
    if (!email.endsWith("@gmail.com")) return "Email phải là gmail.com!";

    if (!password) return "Password không được bỏ trống!";
    if (password.length < 6) return "Password phải có ít nhất 6 ký tự!";

    return null;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const check = validateform(formData.email, formData.password);
    if (check) {
      setErrorMsg(check);
      return;
    }

    const user = userData.find(
      (u) => u.email === formData.email && u.password === formData.password
    );

    if (!user) {
      setErrorMsg("Sai email hoặc mật khẩu!");
      return;
    }
    if(user.status ==false){
      setErrorMsg("Tài Khoản đã bị khóa !!!");
      return
    }
    localStorage.setItem("Email", user.email);

    if (formData.keepSignedIn) {
      localStorage.setItem("email", user.email);
      localStorage.setItem("password", user.password);
    } else {
      localStorage.removeItem("email");
      localStorage.removeItem("password");
    }

    if (user.role === "admin") {
      nav("/admin");
    } else if (user.role === "artist") {
      nav("/artistpage");
    } else {
      onlogin(formData.email);
    }
  };
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    setErrorMsg("");
  };

  return (
    <>
    {errorMsg!=="" ? <Error errortext={errorMsg}></Error>:<></>}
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
        >
          <img src={headphonesImg} alt="Headphones" className="w-full h-full" />
        </div>

        
        <div className="lg:absolute lg:left-[480px] lg:top-1/2 lg:translate-y-[-50%] lg:w-[540px] relative w-full px-6 py-12 sm:px-12 sm:py-16">
          <div className="flex flex-col gap-6 items-center">

            <p className="text-[36px] md:text-[42px] text-white font-['Josefin_Sans']">
              Login / Sign In
            </p>

            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-[18px] w-full items-center"
            >
              <div className="flex flex-col gap-[18px] w-full">

                
                <div className="bg-white h-10 rounded-[5px] w-full flex items-center px-[20px]">
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    className="flex-1 text-[#6c757d] bg-transparent outline-none"
                  />
                  <Mail size={20} className="text-[#6C757D]" strokeWidth={1.5} />
                </div>
                <div className="bg-white h-10 rounded-[5px] w-full flex items-center px-[20px]">
                  <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    value={formData.password}
                    onChange={handleChange}
                    className="flex-1 text-[#6c757d] bg-transparent outline-none"
                  />
                  <Lock size={20} className="text-[#6C757D]" strokeWidth={1.5} />
                </div>

              
                <div className="flex justify-between items-center w-full text-white">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      name="keepSignedIn"
                      checked={formData.keepSignedIn}
                      onChange={handleChange}
                    />
                    Keep me signed in
                  </label>

                  <button type="button" className="hover:underline">
                    Forgot Password?
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="h-12 max-w-[150px] w-full rounded-3xl border border-white text-white hover:bg-white/10 mt-2"
              >
                Login Now
              </button>

              <button
                type="button"
                onClick={onSwitchToRegister}
                className="text-white hover:underline"
              >
                Don’t Have An Account? Register Here
              </button>

            </form>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
