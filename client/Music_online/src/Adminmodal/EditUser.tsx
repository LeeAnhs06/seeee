/* eslint-disable react-hooks/set-state-in-effect */
import React, { useEffect, useState } from "react";
import { Modal } from "antd";
import { Edit2 } from "lucide-react";
import type { person } from "../types/user";
import { useOutletContext } from "react-router-dom";
type prop = {
  user: person;
};
type context={
    editUser:(person:person)=>void
}
export default function EditUser({ user }: prop) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const {editUser}=useOutletContext<context>()
  const [User, setUser] = useState<person>({
    id: 0,
    name: "",
    email: "",
    password: "",
    role: "user",
    subscription: "Free",
    status: true,
  });
  useEffect(() => {
    setUser({
      id: user.id,
      name: user.name,
      email: user.email,
      password: user.password,
      role: user.role,
      subscription: user.subscription,
      status: user.status,
    });
  }, [user]);
  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    console.log(User);
    setUser({...User,status:Boolean(User.status)})
    editUser(User)
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setUser((prev) => ({
    ...prev,
    [name]:
      name === "status"
        ? value === "true" 
        : value,
  }));
  };

  return (
    <>
      <button
        className="p-2 text-blue-400 hover:bg-blue-500/20 rounded-lg transition-colors"
        onClick={showModal}
      >
        <Edit2 size={16} />
      </button>
      <Modal
        title="Chỉnh Sửa Tài khoản"
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-gray-400 mb-1 text-sm">Tên</label>
            <input
              name="name"
              type="text"
              value={User.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-700 rounded-lg
        placeholder-gray-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-400 mb-1 text-sm">Email</label>
            <input
              name="email"
              type="email"
              required
              value={User.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-700 rounded-lg
        placeholder-gray-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-400 mb-1 text-sm">Vai trò</label>
            <select
              name="role"
              value={User.role}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-700 rounded-lg
        focus:outline-none focus:border-blue-500"
            >
              <option value="User">User</option>
              <option value="Artist">Artist</option>
              <option value="Admin">Admin</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-400 mb-1 text-sm">Gói cước</label>
            <select
              name="subscription"
              value={User.subscription}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-700 rounded-lg
        focus:outline-none focus:border-blue-500"
            >
              <option value="Free">Free</option>
              <option value="Premium">Premium</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-400 mb-1 text-sm">
              Trạng thái
            </label>
            <select
              name="status"
              value={String(User.status)}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-700 rounded-lg
        focus:outline-none focus:border-blue-500"
            >
              <option value="true">Online</option>
              <option value="false">Offline</option>
            </select>
          </div>
        </div>
      </Modal>
    </>
  );
}
