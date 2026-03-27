import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";
import { examOptions } from "@/data/sampleData";

export const HeroSection = () => {
  const { user } = useAuth();
  const selectedExamData = user?.selectedExam 
    ? examOptions.find(e => e.id === user.selectedExam) 
    : null;

  return (
    <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-hero relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center">
          {selectedExamData && (
            <Badge variant="secondary" className="mb-4 px-4 py-2 text-sm font-medium bg-white/20 text-white border-white/30 backdrop-blur-sm">
              🚀 Personalized for your {selectedExamData.name} Journey
            </Badge>
          )}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            {selectedExamData ? (
              <>
                Master Your
                <span className="block bg-gradient-to-r from-yellow-300 to-white bg-clip-text text-transparent">
                  {selectedExamData.name} Exam
                </span>
              </>
            ) : (
              <>
                Master Your
                <span className="block bg-gradient-to-r from-yellow-300 to-white bg-clip-text text-transparent">
                  Competitive Exams
                </span>
              </>
            )}
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            {selectedExamData ? (
              `Comprehensive ${selectedExamData.fullName} preparation platform. Smart learning with AI-powered insights tailored for ${selectedExamData.subjects.join(", ")}.`
            ) : (
              "Comprehensive preparation platform for JEE, GATE, CAT, NEET, UPSC, PGCET and more. Smart learning with AI-powered insights."
            )}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {selectedExamData && (
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-bold" asChild>
                <a href={`/${selectedExamData.id}`}>Continue Learning {selectedExamData.name}</a>
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
