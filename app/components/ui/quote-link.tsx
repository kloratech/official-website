"use client";

import React from "react";
import { requestQuote } from "@/lib/quote";
import { cn } from "@/lib/utils";

/** Goes to the quote form with the right service already chosen. */
export const QuoteLink: React.FC<{ service: string; className?: string; children: React.ReactNode }> = ({ service, className, children }) => (
  <a href="#contact" onClick={() => requestQuote(service)} className={cn(className)}>{children}</a>
);
