
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, FileText, Bell, List, Brain } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ResourceList } from "@/components/resources/ResourceList";

const Kcet = () => {
  const [activeTab, setActiveTab] = useState("study-material");

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">KCET Preparation</Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Karnataka CET</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive preparation resources for Engineering, Pharmacy, and Agriculture admissions in Karnataka.
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 mb-8">
            <TabsTrigger value="study-material" className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              <span className="hidden sm:inline">Study Material</span>
            </TabsTrigger>
            <TabsTrigger value="papers" className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              <span className="hidden sm:inline">Previous Papers</span>
            </TabsTrigger>
            <TabsTrigger value="updates" className="flex items-center gap-2">
              <Bell className="w-4 h-4" />
              <span className="hidden sm:inline">Updates</span>
            </TabsTrigger>
            <TabsTrigger value="syllabus" className="flex items-center gap-2">
              <List className="w-4 h-4" />
              <span className="hidden sm:inline">Syllabus</span>
            </TabsTrigger>
            <TabsTrigger value="quiz" className="flex items-center gap-2">
              <Brain className="w-4 h-4" />
              <span className="hidden sm:inline">Quiz</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="study-material">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">KCET Study Materials</h2>
              <ResourceList category="KCET" type="pdf" />
            </div>
          </TabsContent>

          <TabsContent value="papers">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">KCET Previous Year Papers</h2>
              <ResourceList category="KCET" topic="Biology" />
            </div>
          </TabsContent>

          <TabsContent value="updates">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Latest Updates</h2>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-3 h-3 rounded-full mt-2 bg-destructive"></div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                         <Badge variant="destructive">Important</Badge>
                        <span className="text-sm text-muted-foreground">March 26, 2026</span>
                      </div>
                      <h3 className="text-lg font-semibold mb-2">KCET 2026 Exam Dates Announced</h3>
                      <p className="text-muted-foreground">The Karnataka Examinations Authority (KEA) has released the official schedule for KCET 2026. Registration opens next month.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="syllabus">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">KCET Syllabus 2026</h2>
              <p className="text-muted-foreground">The syllabus covers 1st and 2nd PUC Physics, Chemistry, and Mathematics/Biology as prescribed by the Department of Pre-University Education.</p>
            </div>
          </TabsContent>

          <TabsContent value="quiz">
            <div className="text-center py-12">
              <Brain className="w-16 h-16 mx-auto mb-4 text-primary" />
              <h2 className="text-2xl font-bold mb-4">KCET Mock Tests</h2>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Sharpen your speed with KCET specific timed quizzes.
              </p>
              <Button size="lg" disabled>Coming Soon</Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Kcet;
