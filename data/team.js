import {
  facultyCoordinator2025_2026,
  team2025_2026,
} from "@/data/team-2025-2026";
import { team2026_2027 } from "@/data/team-2026-2027";

export const DEFAULT_TEAM_YEAR = "2026-2027";

export const facultyCoordinator = facultyCoordinator2025_2026;

export const teamYears = [
  {
    id: "2026-2027",
    label: "2026–2027",
    shortStatus: "Current",
    data: team2026_2027,
  },
  {
    id: "2025-2026",
    label: "2025–2026",
    shortStatus: "Past",
    data: team2025_2026,
  },
];

export const teamByYear = {
  "2026-2027": team2026_2027,
  "2025-2026": team2025_2026,
};

// Backwards-compatible named exports for any existing consumers
export const leadership = team2025_2026.leadership;
export const domainLeads = team2025_2026.domainLeads;
