import { useState, useEffect, useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  ScatterChart,
  Scatter,
  LineChart,
  Line,
  AreaChart,
  Area,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from "recharts";
import { Users, TrendingUp, BookOpen, Monitor, Calendar, Award, Moon, Heart, Dumbbell, Smartphone } from "lucide-react";
import Navigation from "@/components/Navigation";
import {
  StudentData,
  parseCSV,
  getStudyHoursDistribution,
  getScreenTimeVsScore,
  getSocialMediaVsScore,
  getAttendanceVsScore,
  getSleepVsScore,
  getDietVsScore,
  getMentalHealthVsScore,
  getGenderDistribution,
  getPerformanceDistribution,
  getParentalEducationVsScore,
  getExerciseVsScore,
  getExtracurricularImpact,
  getPartTimeJobImpact,
  getCorrelationData,
  getSummaryStats,
} from "@/lib/studentData";

const COLORS = {
  primary: "hsl(221, 83%, 53%)",
  accent: "hsl(168, 76%, 42%)",
  secondary: "hsl(250, 83%, 60%)",
  warning: "hsl(48, 96%, 53%)",
  danger: "hsl(0, 84%, 60%)",
  success: "hsl(142, 76%, 42%)",
};

const DataAnalysis = () => {
  const [data, setData] = useState<StudentData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/data/student_habits.csv")
      .then((res) => res.text())
      .then((csvText) => {
        const parsed = parseCSV(csvText);
        setData(parsed);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading CSV:", err);
        setLoading(false);
      });
  }, []);

  const studyDistribution = useMemo(() => getStudyHoursDistribution(data), [data]);
  const screenVsScore = useMemo(() => getScreenTimeVsScore(data), [data]);
  const socialMediaVsScore = useMemo(() => getSocialMediaVsScore(data), [data]);
  const attendanceVsScore = useMemo(() => getAttendanceVsScore(data), [data]);
  const sleepVsScore = useMemo(() => getSleepVsScore(data), [data]);
  const dietVsScore = useMemo(() => getDietVsScore(data), [data]);
  const mentalHealthVsScore = useMemo(() => getMentalHealthVsScore(data), [data]);
  const genderDistribution = useMemo(() => getGenderDistribution(data), [data]);
  const performanceDistribution = useMemo(() => getPerformanceDistribution(data), [data]);
  const parentalEducation = useMemo(() => getParentalEducationVsScore(data), [data]);
  const exerciseVsScore = useMemo(() => getExerciseVsScore(data), [data]);
  const extracurricularImpact = useMemo(() => getExtracurricularImpact(data), [data]);
  const partTimeJobImpact = useMemo(() => getPartTimeJobImpact(data), [data]);
  const correlationData = useMemo(() => getCorrelationData(data), [data]);
  const stats = useMemo(() => getSummaryStats(data), [data]);

  const StatCard = ({ icon: Icon, label, value, subtext, color }: any) => (
    <div className="bg-card rounded-xl p-5 shadow-card border border-border animate-fade-in-up">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">{label}</p>
          <p className="text-2xl font-bold text-foreground mt-1">{value}</p>
          {subtext && <p className="text-xs text-muted-foreground mt-0.5">{subtext}</p>}
        </div>
        <div className="p-2.5 rounded-lg" style={{ backgroundColor: `${color}15` }}>
          <Icon className="w-5 h-5" style={{ color }} />
        </div>
      </div>
    </div>
  );

  const ChartCard = ({ title, children, className = "" }: any) => (
    <div className={`bg-card rounded-xl p-6 shadow-card border border-border animate-fade-in-up ${className}`}>
      <h3 className="text-base font-semibold text-foreground mb-4">{title}</h3>
      {children}
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen gradient-surface">
        <Navigation />
        <div className="flex items-center justify-center h-[60vh]">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading student data...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-surface">
      <Navigation />

      {/* Header */}
      <header className="gradient-hero text-primary-foreground py-10 px-4">
        <div className="container mx-auto max-w-7xl">
          <h1 className="text-3xl md:text-4xl font-bold text-center mb-2">
            Student Habits & Performance Analysis
          </h1>
          <p className="text-center text-primary-foreground/80 max-w-2xl mx-auto">
            Comprehensive visualization of {stats.totalStudents.toLocaleString()} students' lifestyle habits and academic outcomes
          </p>
        </div>
      </header>

      <main className="container mx-auto max-w-7xl px-4 py-8">
        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3 mb-8">
          <StatCard icon={Users} label="Students" value={stats.totalStudents.toLocaleString()} color={COLORS.primary} />
          <StatCard icon={Award} label="Avg Score" value={stats.avgScore} color={COLORS.accent} />
          <StatCard icon={BookOpen} label="Study/Day" value={`${stats.avgStudyHours}h`} color={COLORS.secondary} />
          <StatCard icon={Monitor} label="Screen Time" value={`${stats.avgScreenTime}h`} color={COLORS.warning} />
          <StatCard icon={Calendar} label="Attendance" value={`${stats.avgAttendance}%`} color={COLORS.primary} />
          <StatCard icon={Moon} label="Avg Sleep" value={`${stats.avgSleep}h`} color={COLORS.secondary} />
          <StatCard icon={Heart} label="Mental Health" value={`${stats.avgMentalHealth}/10`} color={COLORS.danger} />
          <StatCard icon={TrendingUp} label="Pass Rate" value={`${stats.passingRate}%`} color={COLORS.success} />
        </div>

        {/* Row 1: Study & Screen Time */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <ChartCard title="📚 Study Hours vs Average Exam Score">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={studyDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="range" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }} />
                <Legend />
                <Bar dataKey="avgScore" name="Avg Score" fill={COLORS.primary} radius={[4, 4, 0, 0]} />
                <Bar dataKey="count" name="Students" fill={COLORS.accent} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="📱 Total Screen Time Impact">
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={screenVsScore}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="range" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }} />
                <Legend />
                <Area type="monotone" dataKey="avgScore" name="Avg Score" fill={COLORS.danger} fillOpacity={0.3} stroke={COLORS.danger} strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* Row 2: Social Media & Attendance */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <ChartCard title="📲 Social Media Hours vs Score">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={socialMediaVsScore}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="range" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }} />
                <Legend />
                <Bar dataKey="avgScore" name="Avg Score" fill={COLORS.warning} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="📅 Attendance vs Performance">
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={attendanceVsScore}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="range" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }} />
                <Legend />
                <Line type="monotone" dataKey="avgScore" name="Avg Score" stroke={COLORS.accent} strokeWidth={3} dot={{ fill: COLORS.accent, r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* Row 3: Performance & Sleep */}
        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          <ChartCard title="🎯 Performance Distribution">
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={performanceDistribution} cx="50%" cy="50%" innerRadius={50} outerRadius={90} paddingAngle={3} dataKey="count" label={({ category, percent }) => `${category} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
                  {performanceDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }} />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="😴 Sleep Quality Impact">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={sleepVsScore} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                <YAxis dataKey="category" type="category" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} width={70} />
                <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }} />
                <Legend />
                <Bar dataKey="avgScore" name="Avg Score" fill={COLORS.secondary} radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="🍎 Diet Quality vs Score">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={dietVsScore}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="quality" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }} />
                <Bar dataKey="avgScore" name="Avg Score" fill={COLORS.success} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* Row 4: Mental Health, Exercise, Parental Education */}
        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          <ChartCard title="🧠 Mental Health Rating vs Score">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={mentalHealthVsScore}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="range" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }} />
                <Bar dataKey="avgScore" name="Avg Score" fill={COLORS.danger} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="🏃 Exercise Frequency vs Score">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={exerciseVsScore}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="range" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }} />
                <Bar dataKey="avgScore" name="Avg Score" fill={COLORS.accent} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="🎓 Parental Education vs Score">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={parentalEducation}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="level" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }} />
                <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }} />
                <Bar dataKey="avgScore" name="Avg Score" fill={COLORS.primary} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* Row 5: Binary Factors & Gender */}
        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          <ChartCard title="🎭 Extracurricular Impact">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={extracurricularImpact}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="participation" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} domain={[0, 100]} />
                <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }} />
                <Bar dataKey="avgScore" name="Avg Score" fill={COLORS.secondary} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="💼 Part-Time Job Impact">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={partTimeJobImpact}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="hasJob" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} domain={[0, 100]} />
                <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }} />
                <Bar dataKey="avgScore" name="Avg Score" fill={COLORS.warning} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="👥 Gender Distribution">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={genderDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="gender" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }} />
                <Legend />
                <Bar dataKey="avgScore" name="Avg Score" fill={COLORS.primary} radius={[4, 4, 0, 0]} />
                <Bar dataKey="count" name="Count" fill={COLORS.accent} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* Scatter Plot */}
        <ChartCard title="📊 Study Hours vs Exam Score Correlation (Sample of 150)" className="mb-6">
          <ResponsiveContainer width="100%" height={400}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis type="number" dataKey="studyHours" name="Study Hours" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} label={{ value: "Study Hours/Day", position: "bottom", fill: "hsl(var(--muted-foreground))" }} />
              <YAxis type="number" dataKey="score" name="Score" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} label={{ value: "Exam Score", angle: -90, position: "insideLeft", fill: "hsl(var(--muted-foreground))" }} />
              <Tooltip cursor={{ strokeDasharray: "3 3" }} contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }} />
              <Scatter name="Students" data={correlationData} fill={COLORS.primary}>
                {correlationData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS.primary} fillOpacity={0.6} />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Data Info */}
        <div className="bg-accent/10 rounded-xl p-6 border border-accent/20">
          <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
            <span>✅</span> Real Dataset Loaded
          </h3>
          <p className="text-sm text-muted-foreground">
            Displaying analysis of actual {stats.totalStudents} student records including study habits, screen time (social media + Netflix), 
            sleep patterns, diet quality, exercise frequency, mental health ratings, and academic performance.
          </p>
        </div>
      </main>

      <footer className="border-t border-border py-8 mt-12">
        <div className="container mx-auto max-w-7xl px-4 text-center">
          <p className="text-sm text-muted-foreground">Student Habits & Performance Analysis Dashboard</p>
        </div>
      </footer>
    </div>
  );
};

export default DataAnalysis;
