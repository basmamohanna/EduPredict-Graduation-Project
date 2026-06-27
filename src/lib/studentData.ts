export interface StudentData {
  student_id: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  study_hours_per_day: number;
  social_media_hours: number;
  netflix_hours: number;
  part_time_job: boolean;
  attendance_percentage: number;
  sleep_hours: number;
  diet_quality: string;
  exercise_frequency: number;
  parental_education_level: string;
  internet_quality: string;
  mental_health_rating: number;
  extracurricular_participation: boolean;
  exam_score: number;
  total_screen_time: number;
  study_leisure_ratio: number;
  sleep_category: string;
  performance_category: string;
}

export const parseCSV = (csvText: string): StudentData[] => {
  const lines = csvText.trim().split("\n");
  const headers = lines[0].split(",");

  return lines.slice(1).map((line) => {
    const values = line.split(",");
    return {
      student_id: values[0],
      age: parseFloat(values[1]),
      gender: values[2] as "Male" | "Female" | "Other",
      study_hours_per_day: parseFloat(values[3]),
      social_media_hours: parseFloat(values[4]),
      netflix_hours: parseFloat(values[5]),
      part_time_job: values[6] === "Yes",
      attendance_percentage: parseFloat(values[7]),
      sleep_hours: parseFloat(values[8]),
      diet_quality: values[9],
      exercise_frequency: parseInt(values[10]),
      parental_education_level: values[11],
      internet_quality: values[12],
      mental_health_rating: parseInt(values[13]),
      extracurricular_participation: values[14] === "Yes",
      exam_score: parseFloat(values[15]),
      total_screen_time: parseFloat(values[16]),
      study_leisure_ratio: parseFloat(values[17]),
      sleep_category: values[18],
      performance_category: values[19],
    };
  });
};

// Aggregation helpers
export const getStudyHoursDistribution = (data: StudentData[]) => {
  const ranges = [
    { range: "0-1h", min: 0, max: 1 },
    { range: "1-2h", min: 1, max: 2 },
    { range: "2-3h", min: 2, max: 3 },
    { range: "3-4h", min: 3, max: 4 },
    { range: "4-5h", min: 4, max: 5 },
    { range: "5-6h", min: 5, max: 6 },
    { range: "6h+", min: 6, max: Infinity },
  ];

  return ranges.map(({ range, min, max }) => {
    const students = data.filter(s => s.study_hours_per_day >= min && s.study_hours_per_day < max);
    return {
      range,
      count: students.length,
      avgScore: students.length ? Math.round(students.reduce((sum, s) => sum + s.exam_score, 0) / students.length) : 0,
    };
  });
};

export const getScreenTimeVsScore = (data: StudentData[]) => {
  const ranges = [
    { range: "0-2h", min: 0, max: 2 },
    { range: "2-4h", min: 2, max: 4 },
    { range: "4-6h", min: 4, max: 6 },
    { range: "6-8h", min: 6, max: 8 },
    { range: "8h+", min: 8, max: Infinity },
  ];

  return ranges.map(({ range, min, max }) => {
    const students = data.filter(s => s.total_screen_time >= min && s.total_screen_time < max);
    return {
      range,
      count: students.length,
      avgScore: students.length ? Math.round(students.reduce((sum, s) => sum + s.exam_score, 0) / students.length) : 0,
    };
  });
};

export const getSocialMediaVsScore = (data: StudentData[]) => {
  const ranges = [
    { range: "0-1h", min: 0, max: 1 },
    { range: "1-2h", min: 1, max: 2 },
    { range: "2-3h", min: 2, max: 3 },
    { range: "3-4h", min: 3, max: 4 },
    { range: "4h+", min: 4, max: Infinity },
  ];

  return ranges.map(({ range, min, max }) => {
    const students = data.filter(s => s.social_media_hours >= min && s.social_media_hours < max);
    return {
      range,
      count: students.length,
      avgScore: students.length ? Math.round(students.reduce((sum, s) => sum + s.exam_score, 0) / students.length) : 0,
    };
  });
};

export const getAttendanceVsScore = (data: StudentData[]) => {
  const ranges = [
    { range: "60-70%", min: 60, max: 70 },
    { range: "70-80%", min: 70, max: 80 },
    { range: "80-90%", min: 80, max: 90 },
    { range: "90-100%", min: 90, max: 101 },
  ];

  return ranges.map(({ range, min, max }) => {
    const students = data.filter(s => s.attendance_percentage >= min && s.attendance_percentage < max);
    return {
      range,
      count: students.length,
      avgScore: students.length ? Math.round(students.reduce((sum, s) => sum + s.exam_score, 0) / students.length) : 0,
    };
  });
};

export const getSleepVsScore = (data: StudentData[]) => {
  const categories = ["Poor", "Good", "Excessive"];
  return categories.map(category => {
    const students = data.filter(s => s.sleep_category === category);
    return {
      category,
      count: students.length,
      avgScore: students.length ? Math.round(students.reduce((sum, s) => sum + s.exam_score, 0) / students.length) : 0,
    };
  });
};

export const getDietVsScore = (data: StudentData[]) => {
  const qualities = ["Poor", "Fair", "Good"];
  return qualities.map(quality => {
    const students = data.filter(s => s.diet_quality === quality);
    return {
      quality,
      count: students.length,
      avgScore: students.length ? Math.round(students.reduce((sum, s) => sum + s.exam_score, 0) / students.length) : 0,
    };
  });
};

export const getMentalHealthVsScore = (data: StudentData[]) => {
  const ranges = [
    { range: "1-3", min: 1, max: 4 },
    { range: "4-6", min: 4, max: 7 },
    { range: "7-10", min: 7, max: 11 },
  ];

  return ranges.map(({ range, min, max }) => {
    const students = data.filter(s => s.mental_health_rating >= min && s.mental_health_rating < max);
    return {
      range,
      count: students.length,
      avgScore: students.length ? Math.round(students.reduce((sum, s) => sum + s.exam_score, 0) / students.length) : 0,
    };
  });
};

export const getGenderDistribution = (data: StudentData[]) => {
  const genders = ["Male", "Female", "Other"];
  return genders.map(gender => {
    const students = data.filter(s => s.gender === gender);
    return {
      gender,
      count: students.length,
      avgScore: students.length ? Math.round(students.reduce((sum, s) => sum + s.exam_score, 0) / students.length) : 0,
    };
  });
};

export const getPerformanceDistribution = (data: StudentData[]) => {
  const categories = [
    { category: "Excellent", color: "hsl(168, 76%, 42%)" },
    { category: "Good", color: "hsl(142, 76%, 42%)" },
    { category: "Average", color: "hsl(48, 96%, 53%)" },
    { category: "Poor", color: "hsl(0, 84%, 60%)" },
  ];

  return categories.map(({ category, color }) => ({
    category,
    count: data.filter(s => s.performance_category === category).length,
    fill: color,
  }));
};

export const getParentalEducationVsScore = (data: StudentData[]) => {
  const levels = ["None", "High School", "Bachelor", "Master"];
  return levels.map(level => {
    const students = data.filter(s => s.parental_education_level === level);
    return {
      level,
      count: students.length,
      avgScore: students.length ? Math.round(students.reduce((sum, s) => sum + s.exam_score, 0) / students.length) : 0,
    };
  });
};

export const getExerciseVsScore = (data: StudentData[]) => {
  const ranges = [
    { range: "0-1x", min: 0, max: 2 },
    { range: "2-3x", min: 2, max: 4 },
    { range: "4-5x", min: 4, max: 6 },
    { range: "6+x", min: 6, max: Infinity },
  ];

  return ranges.map(({ range, min, max }) => {
    const students = data.filter(s => s.exercise_frequency >= min && s.exercise_frequency < max);
    return {
      range,
      count: students.length,
      avgScore: students.length ? Math.round(students.reduce((sum, s) => sum + s.exam_score, 0) / students.length) : 0,
    };
  });
};

export const getExtracurricularImpact = (data: StudentData[]) => {
  const yes = data.filter(s => s.extracurricular_participation);
  const no = data.filter(s => !s.extracurricular_participation);
  return [
    { participation: "Yes", count: yes.length, avgScore: Math.round(yes.reduce((sum, s) => sum + s.exam_score, 0) / yes.length) },
    { participation: "No", count: no.length, avgScore: Math.round(no.reduce((sum, s) => sum + s.exam_score, 0) / no.length) },
  ];
};

export const getPartTimeJobImpact = (data: StudentData[]) => {
  const yes = data.filter(s => s.part_time_job);
  const no = data.filter(s => !s.part_time_job);
  return [
    { hasJob: "Yes", count: yes.length, avgScore: Math.round(yes.reduce((sum, s) => sum + s.exam_score, 0) / yes.length) },
    { hasJob: "No", count: no.length, avgScore: Math.round(no.reduce((sum, s) => sum + s.exam_score, 0) / no.length) },
  ];
};

export const getCorrelationData = (data: StudentData[]) => {
  return data.slice(0, 150).map(s => ({
    studyHours: s.study_hours_per_day,
    screenTime: s.total_screen_time,
    attendance: s.attendance_percentage,
    score: s.exam_score,
    sleepHours: s.sleep_hours,
    mentalHealth: s.mental_health_rating,
  }));
};

export const getSummaryStats = (data: StudentData[]) => {
  const avgScore = data.reduce((a, b) => a + b.exam_score, 0) / data.length;
  const avgStudyHours = data.reduce((a, b) => a + b.study_hours_per_day, 0) / data.length;
  const avgScreenTime = data.reduce((a, b) => a + b.total_screen_time, 0) / data.length;
  const avgAttendance = data.reduce((a, b) => a + b.attendance_percentage, 0) / data.length;
  const avgSleep = data.reduce((a, b) => a + b.sleep_hours, 0) / data.length;
  const avgMentalHealth = data.reduce((a, b) => a + b.mental_health_rating, 0) / data.length;

  return {
    totalStudents: data.length,
    avgScore: Math.round(avgScore * 10) / 10,
    avgStudyHours: Math.round(avgStudyHours * 10) / 10,
    avgScreenTime: Math.round(avgScreenTime * 10) / 10,
    avgAttendance: Math.round(avgAttendance),
    avgSleep: Math.round(avgSleep * 10) / 10,
    avgMentalHealth: Math.round(avgMentalHealth * 10) / 10,
    passingRate: Math.round((data.filter(s => s.exam_score >= 60).length / data.length) * 100),
    excellentRate: Math.round((data.filter(s => s.performance_category === "Excellent").length / data.length) * 100),
  };
};
