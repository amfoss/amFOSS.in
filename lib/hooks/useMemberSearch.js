"use client";
import { useMemo } from "react";

const normalize = (value) => String(value ?? "").toLowerCase();

export function useMemberSearch(members, query) {
  return useMemo(() => {
    const q = normalize(query).trim();
    if (!q) return [];
    return members.filter((member) => normalize(member.name).includes(q));
  }, [members, query]);
}
