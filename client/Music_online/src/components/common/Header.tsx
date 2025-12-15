/* eslint-disable react-hooks/set-state-in-effect */
import { Search, Menu, Globe, User, UserPlus } from "lucide-react";
import {  useEffect, useState } from "react";

import { LoginModal } from "../forms/LoginModal";
import { RegisterModal } from "../forms/RegisterModal";
import type { person } from "../../types/user";

interface HeaderProps {
  onMenuClick: () => void;
  userData: person[];
  addUser: (data: person) => void;
}

export function Header({ onMenuClick, userData, addUser }: HeaderProps) {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [email, setEmail] = useState<string>("");
  const handleSwitchToRegister = () => {
    setIsLoginModalOpen(false);
    setIsRegisterModalOpen(true);
  };
  useEffect(()=>{
    const email=localStorage.getItem("Email");
    if(email){
      setEmail(email);
    }
  },[]);
  const handleSwitchToLogin = () => {
    setIsRegisterModalOpen(false);
    setIsLoginModalOpen(true);
  };
  const Logout =()=>{
    localStorage.removeItem("Email")
    window.location.reload();
    setEmail("");
  }
  const handleLoginSuccess = (Email:string) => {
  setIsLoginModalOpen(false);
  setEmail(Email)
};

  return (
    <>
      <header className="bg-[#1b2039] border-b border-[#252b4d] sticky top-0 z-40">
        <div className="hidden lg:flex items-center justify-between gap-6 px-8 py-4">
          <div className="flex items-center gap-6">
            <div className="relative shrink-0">
              <div className="absolute inset-0 bg-[#3bc8e7] rounded-full blur-lg opacity-50"></div>
              <div className="relative w-10 h-10 bg-linear-to-br from-[#3bc8e7] to-[#2fb8d7] rounded-full flex items-center justify-center shadow-lg shadow-[#3bc8e7]/50">
                <span className="text-white font-['Josefin_Sans']">M</span>
              </div>
            </div>
            <div className="relative w-[400px]">
              <input
                type="text"
                placeholder="Search Music Here.."
                className="w-full bg-white border-0 rounded-lg pl-5 pr-14 py-2.5 text-sm text-gray-800 placeholder-gray-500 font-['Josefin_Sans'] focus:outline-none focus:ring-2 focus:ring-[#3bc8e7]"
              />
              <button className="absolute right-0 top-0 bottom-0 bg-[#3bc8e7] hover:bg-[#2fb8d7] px-4 rounded-r-lg transition-colors flex items-center justify-center">
                <Search size={18} className="text-white" />
              </button>
            </div>

           
            <div className="hidden xl:flex items-center gap-3 ml-4">
              <span className="text-[#3bc8e7] text-sm font-['Josefin_Sans']">
                Trending Songs :
              </span>
              <span className="text-gray-400 text-sm whitespace-nowrap">
                Dream your moments, Until I Met You, Gim
              </span>
            </div>
          </div>

         
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 text-white hover:text-[#3bc8e7] transition-colors capitalize font-['Josefin_Sans']">
              <span>Languages</span>
              <Globe size={18} />
            </button>

            {email == "" ? (
              <button
                onClick={handleSwitchToRegister}
                className="bg-[#3bc8e7] hover:bg-[#2fb8d7] text-white px-6 py-2 h-10 rounded-full capitalize font-['Josefin_Sans'] transition-colors shadow-lg shadow-[#3bc8e7]/30"
              >
                Register
              </button>
            ) : (
              <></>
            )}
            {email == "" ? (
              <button
                onClick={handleSwitchToLogin}
                className="bg-[#3bc8e7] hover:bg-[#2fb8d7] text-white px-6 py-2 h-10 rounded-full capitalize font-['Josefin_Sans'] transition-colors shadow-lg shadow-[#3bc8e7]/30"
              >
                Login
              </button>
            ) : (
              <></>
            )}
            {email !== "" ? (
              <button
                onClick={Logout}
                className="bg-[#3bc8e7] hover:bg-[#2fb8d7] text-white px-6 py-2 h-10 rounded-full capitalize font-['Josefin_Sans'] transition-colors shadow-lg shadow-[#3bc8e7]/30"
              >
                Log-out
              </button>
            ) : (
              <></>
            )}
          </div>
        </div>

       
        <div className="flex lg:hidden items-center justify-between gap-4 px-4 py-2.5">
          
          <div className="relative w-[183px]">
            <input
              type="text"
              placeholder="Search Music Here.."
              className="w-full bg-white border-0 rounded-[5px] pl-5 pr-[60px] py-2.5 h-[30px] text-[10px] text-[#6c757d] placeholder-[#6c757d] font-['Josefin_Sans'] focus:outline-none focus:ring-2 focus:ring-[#3bc8e7]"
            />
            <button className="absolute right-0 top-0 bottom-0 bg-[#3bc8e7] hover:bg-[#2fb8d7] px-4 rounded-r-[5px] transition-colors flex items-center justify-center w-[46px]">
              <Search size={14} className="text-white" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSwitchToRegister}
              className="bg-[#3bc8e7] hover:bg-[#2fb8d7] text-white rounded-[20px] size-[30px] flex items-center justify-center transition-colors shadow-lg shadow-[#3bc8e7]/30"
              title="Register"
            >
              <UserPlus size={16} strokeWidth={2} className="-scale-y-100" />
            </button>

         
            <button
              onClick={handleSwitchToLogin}
              className="bg-[#3bc8e7] hover:bg-[#2fb8d7] text-white rounded-[20px] size-[30px] flex items-center justify-center transition-colors shadow-lg shadow-[#3bc8e7]/30"
              title="Login"
            >
              <User size={14} strokeWidth={2} className="-scale-y-100" />
            </button>

           
            <button
              onClick={onMenuClick}
              className="text-white p-1 hover:bg-[#252b4d] rounded transition-colors"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onSwitchToRegister={handleSwitchToRegister}
        userData={userData}
        onlogin={handleLoginSuccess}
      />
      <RegisterModal
        isOpen={isRegisterModalOpen}
        onClose={() => setIsRegisterModalOpen(false)}
        onSwitchToLogin={handleSwitchToLogin}
        addUser={addUser}
        userData={userData}
      />
    </>
  );
}
