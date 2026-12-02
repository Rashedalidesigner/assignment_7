"use client";

import { ReactNode } from "react";
import QueryProvider from "./query.provider";
import GoogleAuthProvider from "./google.provider";

const Provider = ({ children }: { children: ReactNode }) => {
  return (
    <QueryProvider>
      <GoogleAuthProvider>{children}</GoogleAuthProvider>
    </QueryProvider>
  );
};

export default Provider;
