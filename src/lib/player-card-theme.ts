type CardRole = "GOALKEEPER" | "DEFENDER" | "MIDFIELDER" | "FORWARD";

type CardTheme = {
  role: CardRole;
  primary: string;
  secondary: string;
  glow: string;
};

const POSITION_GROUPS = {
  GOALKEEPER: new Set(["ARQ", "GK", "POR"]),
  DEFENDER: new Set(["LD", "LI", "DFC", "DEF", "CB", "LB", "RB"]),
  MIDFIELDER: new Set(["MC", "MCD", "MCO", "MED", "CM", "CDM", "CAM"]),
  FORWARD: new Set(["DC", "ED", "EI", "DEL", "ST", "LW", "RW"]),
} as const;

const THEMES: Record<CardRole, CardTheme> = {
  GOALKEEPER: {
    role: "GOALKEEPER",
    primary: "#ff8a2b",
    secondary: "#2a1200",
    glow: "rgba(255, 138, 43, 0.52)",
  },
  DEFENDER: {
    role: "DEFENDER",
    primary: "#39c8ff",
    secondary: "#002033",
    glow: "rgba(57, 200, 255, 0.52)",
  },
  MIDFIELDER: {
    role: "MIDFIELDER",
    primary: "#9dff00",
    secondary: "#203a00",
    glow: "rgba(157, 255, 0, 0.52)",
  },
  FORWARD: {
    role: "FORWARD",
    primary: "#ff3b3b",
    secondary: "#360000",
    glow: "rgba(255, 59, 59, 0.52)",
  },
};

const normalizePosition = (position: string | null | undefined) =>
  (position || "").trim().toUpperCase();

const getRoleByPosition = (position: string | null | undefined): CardRole => {
  const normalized = normalizePosition(position);

  if (POSITION_GROUPS.GOALKEEPER.has(normalized)) return "GOALKEEPER";
  if (POSITION_GROUPS.DEFENDER.has(normalized)) return "DEFENDER";
  if (POSITION_GROUPS.FORWARD.has(normalized)) return "FORWARD";
  return "MIDFIELDER";
};

export const getPlayerCardTheme = (position: string | null | undefined) =>
  THEMES[getRoleByPosition(position)];

const SKILL_COLORS: Record<string, string> = {
  CONTROL: "#ffe100",
  REGATE: "#9dff00",
  VISION: "#6dd3ff",
  REACCION: "#9dff00",
  AGILIDAD: "#ffe100",
  VELOCIDAD: "#6dd3ff",
  PASES: "#ff9f1a",
  TIRO: "#ff3b3b",
  "TIRO/LARGO": "#ff3b3b",
  CENTROS: "#ff7a00",
  TACTICA: "#ffe100",
  FISICO: "#9dff00",
  LIDER: "#6dd3ff",
  CABECEO: "#ffffff",
  MARCAJE: "#6b21a8",
  SALTO: "#9dff00",
  SOLIDO: "#6dd3ff",
  HINCHADA: "#6b21a8",
};

export const getSkillColor = (skill: string) =>
  SKILL_COLORS[skill.toUpperCase()] || "#ffe100";
