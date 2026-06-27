import { useEffect, useState } from "react";

interface ScoreGaugeProps {
  score: number;
  maxScore?: number;
}

const ScoreGauge = ({ score, maxScore = 100 }: ScoreGaugeProps) => {
  const [animatedScore, setAnimatedScore] = useState(0);
  
  const percentage = Math.min(100, Math.max(0, (score / maxScore) * 100));
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;
  
  const getGradeColor = (score: number) => {
    if (score >= 90) return "hsl(168 76% 42%)"; // accent - A grade
    if (score >= 80) return "hsl(142 76% 42%)"; // green - B grade
    if (score >= 70) return "hsl(48 96% 53%)"; // yellow - C grade
    if (score >= 60) return "hsl(25 95% 53%)"; // orange - D grade
    return "hsl(0 84% 60%)"; // red - F grade
  };

  const getGrade = (score: number) => {
    if (score >= 90) return "A";
    if (score >= 80) return "B";
    if (score >= 70) return "C";
    if (score >= 60) return "D";
    return "F";
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedScore(score);
    }, 100);
    return () => clearTimeout(timer);
  }, [score]);

  return (
    <div className="relative flex flex-col items-center justify-center">
      <div className="relative w-48 h-48">
        {/* Background ring */}
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="hsl(var(--border))"
            strokeWidth="8"
          />
          {/* Animated progress ring */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke={getGradeColor(score)}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000 ease-out"
            style={{
              filter: `drop-shadow(0 0 8px ${getGradeColor(score)})`,
            }}
          />
        </svg>
        
        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span 
            className="text-5xl font-bold transition-all duration-500"
            style={{ color: getGradeColor(score) }}
          >
            {Math.round(animatedScore)}
          </span>
          <span className="text-sm text-muted-foreground font-medium mt-1">
            out of {maxScore}
          </span>
        </div>
      </div>
      
      {/* Grade badge */}
      <div 
        className="mt-4 px-6 py-2 rounded-full font-bold text-lg animate-scale-in"
        style={{ 
          backgroundColor: getGradeColor(score),
          color: "white",
          boxShadow: `0 4px 20px ${getGradeColor(score)}50`
        }}
      >
        Grade {getGrade(score)}
      </div>
    </div>
  );
};

export default ScoreGauge;
