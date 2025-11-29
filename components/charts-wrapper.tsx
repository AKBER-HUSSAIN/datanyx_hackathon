"use client";

import { ReactNode } from "react";

interface ChartsWrapperProps {
  children: ReactNode;
}

export function ChartsWrapper({ children }: ChartsWrapperProps) {
  return <>{children}</>;
}

