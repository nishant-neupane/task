"use client";
import Spinner from "@/components/reuseable/Spinner";
import { fetchUsers } from "@/services/users";
import { User } from "lucide-react";
import React, { useCallback, useEffect, useState } from "react";

const Page = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUser = useCallback(async () => {
    try {
      setLoading(true);
      const data = await fetchUsers(1);
      setUser(data);
    } catch (err) {
      console.error("Error fetching users:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  if (loading)
    return (
      <div className="h-screen flex items-center justify-center">
        <Spinner />
      </div>
    );

  if (error)
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-6xl mb-4">⚠</div>
          <h2 className="text-2xl font-bold text-black/90 mb-2">
            Error Loading Users
          </h2>
          <p className="text-black/60">{error}</p>
          <button
            onClick={fetchProduct}
            className="mt-4 bg-[#3283EC] hover:bg-[#1a7dff] text-white font-semibold py-2 px-6 rounded-lg"
          >
            Try Again
          </button>
        </div>
      </div>
    );

  if (!user)
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <User size={64} className="mx-auto text-black/40 mb-4" />
          <h2 className="text-2xl font-bold text-black/90">
            No Users Available
          </h2>
        </div>
      </div>
    );

  return (
    <div className="container">
      <div>{console.log(user)}</div>
      <div className="text-3xl font-bold">Profile</div>
      <div className="grid grid-cols-2">
        <div className="space-y-4 mt-4">
          <div>
            UserID : {user.id}
          </div>
          <div className="flex gap-10">
            <p>
              First Name : {user.firstName} {user.maidenName}{" "}
            </p>
            <p>Last Name : {user.lastName}</p>{" "}
          </div>
          <div>
            <p>Work at : {user.company.name} as a title : {user.company.title} and post </p>
          </div>
        </div>
        <div></div>
      </div>
    </div>
  );
};

export default Page;
