export type Company = "solo" | "couple" | "group";

export function asCompany(value: unknown): Company {
  return value === "couple" || value === "group" ? value : "solo";
}

export function seatsFor(company: Company) {
  if (company === "couple") return 2;
  if (company === "group") return 6;
  return 1;
}

/** Same lesson for one adult, two, or a small circle. Nobody owes a personal story. */
export function togetherGuide(company: Company, lesson: { title: string; objectives?: string[] }) {
  const aim = lesson.objectives?.find((item) => item.trim()) || lesson.title;
  if (company === "couple") {
    return {
      company,
      label: "A couple",
      seats: "Two adults. Two accounts.",
      prompt: `Stay with this lesson: ${lesson.title}. The aim is: ${aim} Talk about the idea, or use a fictional pair. Either of you can pass.`,
      rules: [
        "Either person can pause the film.",
        "A pass is a complete answer.",
        "Scores and private notes stay on each account.",
      ],
    };
  }
  if (company === "group") {
    return {
      company,
      label: "A small group",
      seats: "Up to six adults.",
      prompt: `Stay with this lesson: ${lesson.title}. The aim is: ${aim} One voice at a time. Anyone can pass. A fictional example is enough.`,
      rules: [
        "One voice at a time.",
        "Anyone can pass without explaining.",
        "Nobody reviews another person’s score.",
      ],
    };
  }
  return {
    company: "solo" as const,
    label: "On your own",
    seats: "One adult. Your own pace.",
    prompt: `This lesson is complete on your own. The aim is: ${aim} You do not need a partner in the room.`,
    rules: [
      "Pause whenever you want.",
      "A private note never has to be shared.",
      "You can open the same lesson with someone later.",
    ],
  };
}
