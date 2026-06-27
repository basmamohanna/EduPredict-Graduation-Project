interface PredictorInput {
  age: number;
  gender: string;
  studyHours: number;
  socialMediaHours: number;
  netflixHours: number;
  sleepHours: number;
  attendance: number;
  dietQuality: string;
  exerciseFrequency: number;
  mentalHealthRating: number;
  partTimeJob: boolean;
  extracurricular: boolean;
}

export function predictScore(input: PredictorInput): number {
  // Base score
  let score = 50;

  // Study hours impact (positive, max +20 points)
  const studyImpact = Math.min(input.studyHours * 3.5, 20);
  score += studyImpact;

  // Screen time impact (negative, max -15 points)
  const totalScreenTime = input.socialMediaHours + input.netflixHours;
  const screenPenalty = Math.max(0, (totalScreenTime - 3) * 2.5);
  score -= Math.min(screenPenalty, 15);

  // Attendance impact (positive, max +20 points)
  const attendanceImpact = (input.attendance / 100) * 20;
  score += attendanceImpact;

  // Sleep impact (optimal 7-8 hours, max +8 points)
  let sleepImpact = 0;
  if (input.sleepHours >= 7 && input.sleepHours <= 8) {
    sleepImpact = 8;
  } else if (input.sleepHours >= 6 && input.sleepHours <= 9) {
    sleepImpact = 5;
  } else {
    sleepImpact = 0;
  }
  score += sleepImpact;

  // Diet quality impact (max +6 points)
  if (input.dietQuality === "Good") {
    score += 6;
  } else if (input.dietQuality === "Fair") {
    score += 3;
  }

  // Exercise frequency impact (max +5 points)
  const exerciseImpact = Math.min(input.exerciseFrequency * 1, 5);
  score += exerciseImpact;

  // Mental health impact (max +8 points)
  const mentalHealthImpact = (input.mentalHealthRating / 10) * 8;
  score += mentalHealthImpact;

  // Extracurricular bonus (+3 points)
  if (input.extracurricular) {
    score += 3;
  }

  // Part-time job slight penalty (-2 points)
  if (input.partTimeJob) {
    score -= 2;
  }

  // Age factor
  if (input.age >= 18) {
    score += 1;
  }

  // Small variance
  const variance = (Math.random() - 0.5) * 2;
  score += variance;

  // Normalize score between 0 and 100
  score = Math.max(0, Math.min(100, score));

  return Math.round(score);
}

export function getScoreInsight(score: number): string {
  if (score >= 90) {
    return "Excellent! This student shows outstanding potential with exceptional study habits, healthy lifestyle, and strong attendance.";
  } else if (score >= 80) {
    return "Great performance expected! Strong balance of academics, health habits, and engagement.";
  } else if (score >= 70) {
    return "Good potential. Consider optimizing sleep, reducing screen time, or improving diet for better results.";
  } else if (score >= 60) {
    return "Average performance. Focus on increasing study hours, improving attendance, and maintaining good health habits.";
  } else {
    return "Room for improvement. Prioritize better study habits, regular sleep, reduced screen time, and consistent attendance.";
  }
}

export type { PredictorInput };
