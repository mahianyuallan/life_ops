export type GymWorkoutIntensity = "Low" | "Moderate" | "High";

export type GymMainSet = {
  exercise: string;
  sets: string;
  reps: string;
  rest: string;
  notes?: string;
};

export type GymWorkoutPlan = {
  title: string;
  objective: string;
  duration: string;
  intensity: GymWorkoutIntensity;
  warmup: string[];
  mainSets: GymMainSet[];
  finisher: string[];
  cooldown: string[];
  coachNotes: string[];
};

function ensureList(input: unknown, fallback: string[]) {
  if (!Array.isArray(input)) {
    return fallback;
  }

  const values = input.map((item) => (typeof item === "string" ? item.trim() : "")).filter(Boolean);
  return values.length ? values : fallback;
}

function ensureMainSets(input: unknown, fallback: GymMainSet[]) {
  if (!Array.isArray(input)) {
    return fallback;
  }

  const rows: GymMainSet[] = [];

  for (const item of input) {
    const row = item as Partial<GymMainSet>;
    if (!row || typeof row !== "object") {
      continue;
    }

    if (!row.exercise || !row.sets || !row.reps || !row.rest) {
      continue;
    }

    rows.push({
      exercise: String(row.exercise),
      sets: String(row.sets),
      reps: String(row.reps),
      rest: String(row.rest),
      notes: row.notes ? String(row.notes) : undefined,
    });
  }

  return rows.length ? rows : fallback;
}

function pickFocus(prompt: string) {
  const text = prompt.toLowerCase();

  if (text.includes("legs") || text.includes("glutes") || text.includes("squat")) {
    return "legs";
  }

  if (text.includes("back") || text.includes("pull") || text.includes("deadlift")) {
    return "back";
  }

  if (text.includes("chest") || text.includes("push") || text.includes("bench")) {
    return "chest";
  }

  if (text.includes("conditioning") || text.includes("fat loss") || text.includes("cardio")) {
    return "conditioning";
  }

  return "full-body";
}

export function fallbackGymPlan(prompt: string): GymWorkoutPlan {
  const focus = pickFocus(prompt);

  if (focus === "legs") {
    return {
      title: "Leg Strength Builder",
      objective: "Build lower-body strength with progressive overload and stable form.",
      duration: "65 min",
      intensity: "High",
      warmup: ["6 min incline walk", "Dynamic hip opener flow", "Bodyweight squat x15"],
      mainSets: [
        { exercise: "Back Squat", sets: "4", reps: "6", rest: "120s" },
        { exercise: "Romanian Deadlift", sets: "4", reps: "8", rest: "90s" },
        { exercise: "Bulgarian Split Squat", sets: "3", reps: "10/leg", rest: "75s" },
        { exercise: "Leg Press", sets: "3", reps: "12", rest: "60s" },
      ],
      finisher: ["Walking lunges x2 rounds", "Wall sit 60s x2"],
      cooldown: ["Hamstring stretch", "Quad stretch", "5 min easy walk"],
      coachNotes: ["Keep RPE around 7-8", "Leave 1-2 reps in reserve on first two compounds"],
    };
  }

  if (focus === "back") {
    return {
      title: "Back and Pull Session",
      objective: "Improve pulling strength and upper-back thickness.",
      duration: "70 min",
      intensity: "High",
      warmup: ["5 min rower", "Band pull-aparts x20", "Scap pull-up activation"],
      mainSets: [
        { exercise: "Deadlift", sets: "4", reps: "5", rest: "150s" },
        { exercise: "Pull-ups", sets: "4", reps: "8", rest: "90s" },
        { exercise: "Barbell Row", sets: "4", reps: "10", rest: "90s" },
        { exercise: "Face Pull", sets: "3", reps: "15", rest: "45s" },
      ],
      finisher: ["Farmer carry 40m x3", "Assault bike 5 min easy-hard intervals"],
      cooldown: ["Lat stretch", "Thoracic rotation work", "Deep nasal breathing 2 min"],
      coachNotes: ["Neutral spine on pulls", "Avoid rushing setup between heavy sets"],
    };
  }

  if (focus === "chest") {
    return {
      title: "Push Power Workout",
      objective: "Increase pressing volume while keeping shoulders healthy.",
      duration: "60 min",
      intensity: "Moderate",
      warmup: ["5 min bike", "Band shoulder prep", "Push-up x12"],
      mainSets: [
        { exercise: "Bench Press", sets: "4", reps: "6", rest: "120s" },
        { exercise: "Incline Dumbbell Press", sets: "3", reps: "10", rest: "75s" },
        { exercise: "Overhead Press", sets: "3", reps: "8", rest: "90s" },
        { exercise: "Cable Fly", sets: "3", reps: "12", rest: "45s" },
      ],
      finisher: ["Push-up ladder 1-10", "Plank hold 60s x2"],
      cooldown: ["Pec doorway stretch", "Triceps stretch", "2 min breath downshift"],
      coachNotes: ["Control eccentric tempo", "Stop 1 rep before form breaks"],
    };
  }

  if (focus === "conditioning") {
    return {
      title: "Conditioning and Core Session",
      objective: "Improve work capacity while protecting recovery.",
      duration: "45 min",
      intensity: "Moderate",
      warmup: ["5 min brisk walk", "Hip and ankle mobility", "World's greatest stretch"],
      mainSets: [
        { exercise: "Kettlebell Swing", sets: "4", reps: "15", rest: "45s" },
        { exercise: "Box Step-ups", sets: "3", reps: "12/leg", rest: "45s" },
        { exercise: "Battle Ropes", sets: "6", reps: "30s", rest: "30s" },
        { exercise: "Hanging Knee Raise", sets: "3", reps: "12", rest: "45s" },
      ],
      finisher: ["EMOM 8: burpees x8 + mountain climbers x20"],
      cooldown: ["Light walk 4 min", "Hip flexor stretch", "Box breathing"],
      coachNotes: ["Stay nasal breathing between rounds", "Keep effort at RPE 7"],
    };
  }

  return {
    title: "Full-Body Performance Session",
    objective: "Build balanced strength and athletic conditioning for the week.",
    duration: "60 min",
    intensity: "Moderate",
    warmup: ["5 min row", "Dynamic mobility flow", "Air squat + push-up prep"],
    mainSets: [
      { exercise: "Goblet Squat", sets: "4", reps: "10", rest: "75s" },
      { exercise: "Dumbbell Bench Press", sets: "4", reps: "10", rest: "75s" },
      { exercise: "Romanian Deadlift", sets: "3", reps: "10", rest: "90s" },
      { exercise: "Seated Row", sets: "3", reps: "12", rest: "60s" },
    ],
    finisher: ["Bike sprint 20s on / 40s off x6"],
    cooldown: ["Hamstring stretch", "T-spine opener", "2 min relaxed breathing"],
    coachNotes: ["Progress load only if form stays clean", "Hydrate and refuel after session"],
  };
}

export function normalizeGymPlan(input: unknown, prompt: string): GymWorkoutPlan {
  const fallback = fallbackGymPlan(prompt);

  if (!input || typeof input !== "object") {
    return fallback;
  }

  const raw = input as Partial<GymWorkoutPlan>;
  const intensity: GymWorkoutIntensity =
    raw.intensity === "Low" || raw.intensity === "Moderate" || raw.intensity === "High"
      ? raw.intensity
      : fallback.intensity;

  return {
    title: typeof raw.title === "string" && raw.title.trim() ? raw.title.trim() : fallback.title,
    objective:
      typeof raw.objective === "string" && raw.objective.trim() ? raw.objective.trim() : fallback.objective,
    duration: typeof raw.duration === "string" && raw.duration.trim() ? raw.duration.trim() : fallback.duration,
    intensity,
    warmup: ensureList(raw.warmup, fallback.warmup),
    mainSets: ensureMainSets(raw.mainSets, fallback.mainSets),
    finisher: ensureList(raw.finisher, fallback.finisher),
    cooldown: ensureList(raw.cooldown, fallback.cooldown),
    coachNotes: ensureList(raw.coachNotes, fallback.coachNotes),
  };
}
