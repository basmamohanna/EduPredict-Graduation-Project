import { useState } from "react";
import { GraduationCap, BarChart3, Brain, Sparkles } from "lucide-react";
import Navigation from "@/components/Navigation";
import PredictorForm from "@/components/PredictorForm";
import ScoreGauge from "@/components/ScoreGauge";
import FactorBreakdown from "@/components/FactorBreakdown";
import { predictScore, getScoreInsight, type PredictorInput } from "@/lib/predictor";

interface PredictionResult {
  score: number;
  factors: PredictorInput;
}

const Index = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);

  const handlePredict = async (data: PredictorInput) => {
    setIsLoading(true);
    
    // Simulate processing time for better UX
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    const score = predictScore(data);
    setPrediction({
      score,
      factors: data,
    });
    
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen gradient-surface">
      <Navigation />
      
      {/* Hero Header */}
      <header className="gradient-hero text-primary-foreground py-12 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-accent animate-pulse-ring" />
          <div className="absolute bottom-10 right-20 w-24 h-24 rounded-full bg-primary-foreground animate-pulse-ring" style={{ animationDelay: "1s" }} />
        </div>
        
        <div className="container mx-auto max-w-6xl relative">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 rounded-2xl bg-primary-foreground/10 backdrop-blur-sm">
              <GraduationCap className="w-8 h-8" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold">
              Student Score Predictor
            </h1>
          </div>
          <p className="text-center text-primary-foreground/80 max-w-2xl mx-auto text-lg">
            Predict exam performance based on study habits, sleep, mental health, and attendance
          </p>
          
          {/* Feature badges */}
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {[
              { icon: Brain, label: "AI-Powered" },
              { icon: BarChart3, label: "Data-Driven" },
              { icon: Sparkles, label: "Instant Results" },
            ].map((feature) => (
              <div
                key={feature.label}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 backdrop-blur-sm text-sm font-medium"
              >
                <feature.icon className="w-4 h-4" />
                {feature.label}
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto max-w-6xl px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form Card */}
          <div className="bg-card rounded-2xl p-8 shadow-card border border-border animate-fade-in-up">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-xl gradient-primary">
                <BarChart3 className="w-5 h-5 text-primary-foreground" />
              </div>
              <h2 className="text-xl font-bold text-foreground">Enter Student Data</h2>
            </div>
            <PredictorForm onPredict={handlePredict} isLoading={isLoading} />
          </div>

          {/* Results Card */}
          <div
            className="bg-card rounded-2xl p-8 shadow-card border border-border animate-fade-in-up"
            style={{ animationDelay: "200ms" }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-xl gradient-accent">
                <Sparkles className="w-5 h-5 text-accent-foreground" />
              </div>
              <h2 className="text-xl font-bold text-foreground">Prediction Results</h2>
            </div>

            {prediction ? (
              <div className="space-y-8">
                {/* Score Gauge */}
                <div className="flex justify-center py-4">
                  <ScoreGauge score={prediction.score} />
                </div>

                {/* Insight */}
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {getScoreInsight(prediction.score)}
                  </p>
                </div>

                {/* Factor Breakdown */}
                <FactorBreakdown factors={{
                  studyHours: prediction.factors.studyHours,
                  screenHours: prediction.factors.socialMediaHours + prediction.factors.netflixHours,
                  attendance: prediction.factors.attendance,
                  age: prediction.factors.age,
                  gender: prediction.factors.gender,
                }} />
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="w-24 h-24 rounded-full bg-secondary/50 flex items-center justify-center mb-6">
                  <GraduationCap className="w-12 h-12 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  No Prediction Yet
                </h3>
                <p className="text-sm text-muted-foreground max-w-xs">
                  Fill in the student data and click "Predict Score" to see the estimated exam performance
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Study Hours Matter",
              description: "Students studying 4-6 hours daily score 15-25 points higher on average.",
            },
            {
              title: "Screen Time Impact",
              description: "Social media use over 4 hours can reduce predicted scores by up to 20 points.",
            },
            {
              title: "Attendance is Key",
              description: "Regular attendance (>90%) is one of the strongest predictors of success.",
            },
          ].map((info, index) => (
            <div
              key={info.title}
              className="p-6 rounded-xl bg-card border border-border shadow-card animate-fade-in-up"
              style={{ animationDelay: `${400 + index * 100}ms` }}
            >
              <h3 className="font-semibold text-foreground mb-2">{info.title}</h3>
              <p className="text-sm text-muted-foreground">{info.description}</p>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8 mt-12">
        <div className="container mx-auto max-w-6xl px-4 text-center">
          <p className="text-sm text-muted-foreground">
            This predictor uses an algorithm based on 1000 students data. Results are estimates and actual outcomes may vary.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
