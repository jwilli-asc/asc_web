"use client";

import { motion } from "motion/react";
import { User } from "lucide-react";
import type { TeamMember } from "@/lib/types";

interface TeamMemberCardProps {
  member: TeamMember;
}

export default function TeamMemberCard({ member }: TeamMemberCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="flex flex-col items-center text-center p-6"
    >
      <div className="w-28 h-28 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-primary-light/20 to-secondary/20 flex items-center justify-center mb-4">
        <User className="w-10 h-10 text-primary/40" />
      </div>
      <h3 className="font-heading text-lg md:text-xl font-bold text-primary-dark">
        {member.name}
      </h3>
      <p className="text-sm text-gray-500 mt-1">{member.role}</p>
    </motion.div>
  );
}
