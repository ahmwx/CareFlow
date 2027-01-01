export interface HumanAvatar {
  id: string;
  label: string;
  category: "Young" | "Adult" | "Senior" | "Clinician" | "Neutral";
  gender: "female" | "male" | "neutral";
  role?: "patient" | "doctor" | "all";
  path: string;
}

export const HUMAN_AVATARS: HumanAvatar[] = [
  { id: "female-young", label: "Young Woman", category: "Young", gender: "female", role: "all", path: "/avatars/peeps/female-young.svg" },
  { id: "male-young", label: "Young Man", category: "Young", gender: "male", role: "all", path: "/avatars/peeps/male-young.svg" },
  { id: "female-adult", label: "Adult Woman", category: "Adult", gender: "female", role: "all", path: "/avatars/peeps/female-adult.svg" },
  { id: "male-adult", label: "Adult Man", category: "Adult", gender: "male", role: "all", path: "/avatars/peeps/male-adult.svg" },
  { id: "female-elder", label: "Senior Woman", category: "Senior", gender: "female", role: "all", path: "/avatars/peeps/female-elder.svg" },
  { id: "male-elder", label: "Senior Man", category: "Senior", gender: "male", role: "all", path: "/avatars/peeps/male-elder.svg" },
  { id: "doctor-female", label: "Dr. Female", category: "Clinician", gender: "female", role: "doctor", path: "/avatars/peeps/doctor-female.svg" },
  { id: "doctor-male", label: "Dr. Male", category: "Clinician", gender: "male", role: "doctor", path: "/avatars/peeps/doctor-male.svg" },
  { id: "neutral", label: "Neutral", category: "Neutral", gender: "neutral", role: "all", path: "/avatars/peeps/neutral.svg" },
];

export function getAvatarById(id?: string | null): HumanAvatar {
  if (!id) return HUMAN_AVATARS.find((a) => a.id === "neutral") || HUMAN_AVATARS[0];
  const found = HUMAN_AVATARS.find((a) => a.id === id);
  return found || HUMAN_AVATARS.find((a) => a.id === "neutral") || HUMAN_AVATARS[0];
}

function normalizeGender(gender?: string | null): "female" | "male" | null {
  if (!gender) return null;
  const g = gender.trim().toLowerCase();
  if (g === "female" || g === "f" || g === "woman" || g === "girl") return "female";
  if (g === "male" || g === "m" || g === "man" || g === "boy") return "male";
  return null;
}

function resolveAge(dob?: string | null, age?: number | null): number | null {
  if (typeof age === "number" && Number.isFinite(age) && age >= 0 && age <= 130) {
    return age;
  }
  if (!dob) return null;
  const birthDate = new Date(dob);
  if (Number.isNaN(birthDate.getTime())) return null;

  const today = new Date();
  let computed = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    computed -= 1;
  }
  if (computed < 0 || computed > 130) return null;
  return computed;
}

/**
 * Assigns an appropriate default avatar based on role, gender, and age/date of birth.
 * - Role doctor/provider: uses clinician avatar matching gender (neutral if unspecified).
 * - Gender + Age: young (<30), adult (30-59), senior (60+).
 * - Gender only: adult avatar matching gender.
 * - Age only or unspecified/other: neutral avatar (never guesses gender from name).
 */
export function getDefaultAvatar(params: {
  role?: string;
  gender?: string | null;
  dob?: string | null;
  age?: number | null;
  name?: string | null;
}): string {
  const { role, dob, age } = params;
  const normalizedRole = role?.trim().toLowerCase();
  const normalizedGender = normalizeGender(params.gender);

  if (normalizedRole === "doctor" || normalizedRole === "provider") {
    if (normalizedGender === "female") return "doctor-female";
    if (normalizedGender === "male") return "doctor-male";
    return "neutral";
  }

  const resolvedAge = resolveAge(dob, age);

  if (!normalizedGender) {
    return "neutral";
  }

  // Gender + Age
  if (resolvedAge !== null) {
    if (resolvedAge >= 60) {
      return normalizedGender === "female" ? "female-elder" : "male-elder";
    }
    if (resolvedAge < 30) {
      return normalizedGender === "female" ? "female-young" : "male-young";
    }
    return normalizedGender === "female" ? "female-adult" : "male-adult";
  }

  // Gender only
  return normalizedGender === "female" ? "female-adult" : "male-adult";
}
