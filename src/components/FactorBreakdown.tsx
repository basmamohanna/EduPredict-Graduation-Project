import { BookOpen, Monitor, Calendar, Clock, User } from "lucide-react";

interface FactorBreakdownProps {
  factors: {
    studyHours: number;
    screenHours: number;
    attendance: number;
    age: number;
    gender: string;
  };
}

const FactorBreakdown = ({ factors }: FactorBreakdownProps) => {
  const getImpact = (type: string) => {
    switch (type) {
      case "study":
        if (factors.studyHours >= 4) return { level: "High", color: "hsl(168 76% 42%)" };
        if (factors.studyHours >= 2) return { level: "Medium", color: "hsl(48 96% 53%)" };
        return { level: "Low", color: "hsl(0 84% 60%)" };
      case "screen":
        if (factors.screenHours <= 2) return { level: "Low", color: "hsl(168 76% 42%)" };
        if (factors.screenHours <= 4) return { level: "Medium", color: "hsl(48 96% 53%)" };
        return { level: "High", color: "hsl(0 84% 60%)" };
      case "attendance":
        if (factors.attendance >= 90) return { level: "Excellent", color: "hsl(168 76% 42%)" };
        if (factors.attendance >= 75) return { level: "Good", color: "hsl(48 96% 53%)" };
        return { level: "Needs Improvement", color: "hsl(0 84% 60%)" };
      default:
        return { level: "Neutral", color: "hsl(var(--muted-foreground))" };
    }
  };

  const factorItems = [
    {
      icon: BookOpen,
      label: "Study Hours",
      value: `${factors.studyHours}h/day`,
      impact: getImpact("study"),
    },
    {
      icon: Monitor,
      label: "Screen Time",
      value: `${factors.screenHours}h/day`,
      impact: getImpact("screen"),
    },
    {
      icon: Calendar,
      label: "Attendance",
      value: `${factors.attendance}%`,
      impact: getImpact("attendance"),
    },
    {
      icon: Clock,
      label: "Age",
      value: `${factors.age} years`,
      impact: { level: "Factor", color: "hsl(var(--primary))" },
    },
    {
      icon: User,
      label: "Gender",
      value: factors.gender,
      impact: { level: "Factor", color: "hsl(var(--primary))" },
    },
  ];

  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold text-foreground mb-4">Factor Analysis</h3>
      {factorItems.map((item, index) => (
        <div
          key={item.label}
          className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 animate-fade-in-up"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <item.icon className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">{item.label}</p>
              <p className="text-xs text-muted-foreground">{item.value}</p>
            </div>
          </div>
          <span
            className="text-xs font-medium px-3 py-1 rounded-full"
            style={{
              backgroundColor: `${item.impact.color}20`,
              color: item.impact.color,
            }}
          >
            {item.impact.level}
          </span>
        </div>
      ))}
    </div>
  );
};

export default FactorBreakdown;
