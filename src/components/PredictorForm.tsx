import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Calculator } from "lucide-react";

interface FormData {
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

interface PredictorFormProps {
  onPredict: (data: FormData) => void;
  isLoading: boolean;
}

const PredictorForm = ({ onPredict, isLoading }: PredictorFormProps) => {
  const [formData, setFormData] = useState<FormData>({
    age: 18,
    gender: "",
    studyHours: 3,
    socialMediaHours: 2,
    netflixHours: 1,
    sleepHours: 7,
    attendance: 85,
    dietQuality: "",
    exerciseFrequency: 3,
    mentalHealthRating: 7,
    partTimeJob: false,
    extracurricular: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.gender && formData.dietQuality) {
      onPredict(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Row 1: Age and Gender */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="age" className="text-sm font-medium text-foreground">
            Age
          </Label>
          <Input
            id="age"
            type="number"
            min={10}
            max={30}
            value={formData.age}
            onChange={(e) => setFormData({ ...formData, age: Number(e.target.value) })}
            className="h-11 text-base bg-secondary/50 border-border focus:border-primary focus:ring-primary"
          />
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-medium text-foreground">Gender</Label>
          <Select
            value={formData.gender}
            onValueChange={(value) => setFormData({ ...formData, gender: value })}
          >
            <SelectTrigger className="h-11 text-base bg-secondary/50 border-border focus:border-primary focus:ring-primary">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Male">Male</SelectItem>
              <SelectItem value="Female">Female</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Study Hours Slider */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <Label className="text-sm font-medium text-foreground">Study Hours/Day</Label>
          <span className="text-sm font-bold text-primary">{formData.studyHours}h</span>
        </div>
        <Slider
          value={[formData.studyHours]}
          onValueChange={(value) => setFormData({ ...formData, studyHours: value[0] })}
          max={10}
          min={0}
          step={0.5}
          className="cursor-pointer"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>0h</span>
          <span>10h</span>
        </div>
      </div>

      {/* Row 2: Social Media and Netflix */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <Label className="text-sm font-medium text-foreground">Social Media</Label>
            <span className="text-sm font-bold text-destructive">{formData.socialMediaHours}h</span>
          </div>
          <Slider
            value={[formData.socialMediaHours]}
            onValueChange={(value) => setFormData({ ...formData, socialMediaHours: value[0] })}
            max={8}
            min={0}
            step={0.5}
            className="cursor-pointer"
          />
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <Label className="text-sm font-medium text-foreground">Netflix</Label>
            <span className="text-sm font-bold text-destructive">{formData.netflixHours}h</span>
          </div>
          <Slider
            value={[formData.netflixHours]}
            onValueChange={(value) => setFormData({ ...formData, netflixHours: value[0] })}
            max={8}
            min={0}
            step={0.5}
            className="cursor-pointer"
          />
        </div>
      </div>

      {/* Row 3: Sleep and Attendance */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <Label className="text-sm font-medium text-foreground">Sleep Hours</Label>
            <span className="text-sm font-bold text-accent">{formData.sleepHours}h</span>
          </div>
          <Slider
            value={[formData.sleepHours]}
            onValueChange={(value) => setFormData({ ...formData, sleepHours: value[0] })}
            max={12}
            min={4}
            step={0.5}
            className="cursor-pointer"
          />
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <Label className="text-sm font-medium text-foreground">Attendance</Label>
            <span className="text-sm font-bold text-primary">{formData.attendance}%</span>
          </div>
          <Slider
            value={[formData.attendance]}
            onValueChange={(value) => setFormData({ ...formData, attendance: value[0] })}
            max={100}
            min={50}
            step={1}
            className="cursor-pointer"
          />
        </div>
      </div>

      {/* Row 4: Diet and Exercise */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className="text-sm font-medium text-foreground">Diet Quality</Label>
          <Select
            value={formData.dietQuality}
            onValueChange={(value) => setFormData({ ...formData, dietQuality: value })}
          >
            <SelectTrigger className="h-11 text-base bg-secondary/50 border-border focus:border-primary focus:ring-primary">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Good">Good</SelectItem>
              <SelectItem value="Fair">Fair</SelectItem>
              <SelectItem value="Poor">Poor</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <Label className="text-sm font-medium text-foreground">Exercise/Week</Label>
            <span className="text-sm font-bold text-accent">{formData.exerciseFrequency}x</span>
          </div>
          <Slider
            value={[formData.exerciseFrequency]}
            onValueChange={(value) => setFormData({ ...formData, exerciseFrequency: value[0] })}
            max={7}
            min={0}
            step={1}
            className="cursor-pointer"
          />
        </div>
      </div>

      {/* Mental Health Rating */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <Label className="text-sm font-medium text-foreground">Mental Health (1-10)</Label>
          <span className="text-sm font-bold text-primary">{formData.mentalHealthRating}</span>
        </div>
        <Slider
          value={[formData.mentalHealthRating]}
          onValueChange={(value) => setFormData({ ...formData, mentalHealthRating: value[0] })}
          max={10}
          min={1}
          step={1}
          className="cursor-pointer"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Poor</span>
          <span>Excellent</span>
        </div>
      </div>

      {/* Toggles Row */}
      <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-secondary/30 border border-border">
        <div className="flex items-center justify-between">
          <Label className="text-sm font-medium text-foreground">Part-Time Job</Label>
          <Switch
            checked={formData.partTimeJob}
            onCheckedChange={(checked) => setFormData({ ...formData, partTimeJob: checked })}
          />
        </div>

        <div className="flex items-center justify-between">
          <Label className="text-sm font-medium text-foreground">Extracurricular</Label>
          <Switch
            checked={formData.extracurricular}
            onCheckedChange={(checked) => setFormData({ ...formData, extracurricular: checked })}
          />
        </div>
      </div>

      <Button
        type="submit"
        disabled={!formData.gender || !formData.dietQuality || isLoading}
        className="w-full h-14 text-base font-semibold gradient-primary hover:opacity-90 transition-opacity shadow-soft"
      >
        <Calculator className="w-5 h-5 mr-2" />
        {isLoading ? "Calculating..." : "Predict Score"}
      </Button>
    </form>
  );
};

export default PredictorForm;
