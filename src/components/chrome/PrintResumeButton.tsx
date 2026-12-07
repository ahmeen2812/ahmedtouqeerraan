"use client";

import React from "react";
import { Printer } from "lucide-react";
import styles from "./SharedPages.module.css";

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className={`${styles.solidBtn} no-print`}
    >
      <Printer size={15} />
      <span>Print / Save as PDF</span>
    </button>
  );
}
