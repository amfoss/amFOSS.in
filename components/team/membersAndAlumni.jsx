"use client";
import React, { useEffect, useRef, useState } from "react";
import Title from "@/components/ui/title";
import MemberCard from "@/components/team/memberCard";
import Link from "next/link";
import { motion } from "framer-motion";
import { useResponsiveGrid } from "@/lib/hooks/useResponsiveGrid";
import { useMemberSearch } from "@/lib/hooks/useMemberSearch";

const CDN_URL='https://cdn.jsdelivr.net/gh'

const slugify = (str) =>
  String(str)
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

const MembersAndAlumni = ({ membersData, title }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const searchRef = useRef(null);
  const isSearching = searchQuery.trim() !== "";

  // Matches for the pop-out dropdown only. The grid below never changes
  // while searching — the page behind the dropdown stays exactly as it was.
  const filteredMembers = useMemberSearch(membersData, searchQuery);

  // useResponsiveGrid operates on the full list, so See more / See less
  // is never disturbed by a search.
  const { visibleMembers, showAllMembers, toggleMembersVisibility } =
    useResponsiveGrid(membersData);

  // Close the dropdown when the user taps anywhere outside it.
  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <div className="w-full mx-auto max-w-screen-2xl px-6 xs:px-8 sm:px-16 pt-10 md:pb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <Title title={title} />
        </div>
        <div ref={searchRef} className="relative w-full max-w-md">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#9CA3AF"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </span>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => {
              if (searchQuery.trim() !== "") setIsOpen(true);
            }}
            placeholder={`Search ${title.toLowerCase()}`}
            aria-label={`Search ${title.toLowerCase()} by name`}
            className="w-full rounded-full bg-[#252524] text-white placeholder-gray-400 pl-11 pr-4 py-3 outline-none border border-transparent focus:border-gray-500"
          />
          {isOpen && isSearching && (
            <div className="absolute left-0 right-0 top-full mt-2 z-50 rounded-2xl bg-[#252524] border border-white/10 shadow-xl overflow-hidden max-h-80 overflow-y-auto">
              {filteredMembers.length === 0 ? (
                <p className="px-4 py-3 text-white text-center">
                  No members found
                </p>
              ) : (
                filteredMembers.map((member) => (
                  <Link
                    key={member.name}
                    href={`/team/${slugify(member.name)}`}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-white/10"
                  >
                    <img
                      src={CDN_URL + member.imgPath}
                      alt=""
                      className="w-10 h-10 rounded-full object-cover shrink-0"
                    />
                    <span className="min-w-0">
                      <span className="block text-white font-bold truncate">
                        {member.name}
                      </span>
                      <span className="block text-gray-400 text-sm truncate">
                        {member.title}
                      </span>
                    </span>
                  </Link>
                ))
              )}
            </div>
          )}
        </div>
      </div>
      <div className="w-full max-w-screen-2xl mx-auto xl:px-1 px-7 sm:px-12 my-10 grid lg:grid-cols-3 md:grid-cols-2 grid-cols-2 col lg:gap-x-20 md:gap-x-10 gap-x-3 lg:gap-y-10">
        {visibleMembers.map((member, i) => (
          <motion.div
            key={member.name}
            initial={{ opacity: 0, x: -50, y: -50 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.01 * i }}
            className="w-full flex justify-center items-center"
          >
            <MemberCard
              key={member.name}
              name={member.name}
              title={member.title}
              githubLink={member.githubLink}
              twitterLink={member.twitterLink}
              linkedinLink={member.linkedinLink}
              mailLink={member.mailLink}
              imgPath={CDN_URL + member.imgPath} // imgPath contains the full external github url
            />
          </motion.div>
        ))}
      </div>
      <button
        className="w-full flex justify-center text-white font-bold text-xl pb-5 md:pb-40"
        onClick={toggleMembersVisibility}
      >
        <div className="flex justify-center flex-col items-center">
          {showAllMembers ? "See less" : "See more"}
          <img
            src="/assets/icons/seeMore2.png"
            className={`w-10 h-10 my-5 ${
              showAllMembers ? "transform rotate-180" : ""
            }`}
          />
        </div>
      </button>
    </>
  );
};

export default MembersAndAlumni;
