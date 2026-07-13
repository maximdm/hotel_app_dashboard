"use client";

import * as React from "react";

export interface User {
  name: string;
  email: string;
  role: string;
  avatar: string;
  initials: string;
}

const defaultUser: User = {
  name: "Maxim Bartos",
  email: "maxim@hotelstop.com",
  role: "Hotel Manager",
  avatar: "https://i.pravatar.cc/150?img=12",
  initials: "MB",
};

interface UserContextType {
  user: User;
}

const UserContext = React.createContext<UserContextType>({
  user: defaultUser,
});

export function UserProvider({ children }: { children: React.ReactNode }) {
  return (
    <UserContext.Provider value={{ user: defaultUser }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return React.useContext(UserContext);
}
