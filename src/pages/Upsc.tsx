import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, FileText, Bell, List, Brain } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { upscData } from "@/data/sampleData";
import { ResourceList } from "@/components/resources/ResourceList";

const Upsc = () => {
  const [activeTab, setActiveTab] = useState("study-material");

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">UPSC Preparation</Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Union Public Service Commission</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Complete preparation resources for UPSC CSE. Your gateway to IAS, IPS, IFS, and other civil services.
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
              <h2 className="text-2xl font-bold">UPSC Study Materials</h2>
              <ResourceList category="UPSC" type="pdf" />
            </div>
          </TabsContent>

          <TabsContent value="papers">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">UPSC Previous Year Papers</h2>
              <ResourceList category="UPSC" topic="Economics" />
            </div>
          </TabsContent>

          <TabsContent value="updates">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Latest Updates & Announcements</h2>
              <div className="space-y-4">
                {upscData.updates.map((update) => (
                  <Card key={update.id}>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className={`w-3 h-3 rounded-full mt-2 ${
                          update.type === 'Important' ? 'bg-destructive' :
                          update.type === 'Update' ? 'bg-warning' : 'bg-success'
                        }`}></div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <Badge variant={
                              update.type === 'Important' ? 'destructive' :
                              update.type === 'Update' ? 'default' : 'secondary'
                            }>
                              {update.type}
                            </Badge>
                            <span className="text-sm text-muted-foreground">{update.date}</span>
                          </div>
                          <h3 className="text-lg font-semibold mb-2">{update.title}</h3>
                          <p className="text-muted-foreground">{update.content}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="syllabus">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">UPSC CSE Syllabus 2025</h2>
              <div className="grid gap-6">
                {Object.entries(upscData.syllabus).map(([subject, topics]) => (
                  <Card key={subject}>
                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                        <BookOpen className="w-5 h-5 text-primary" />
                        {subject}
                      </h3>
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                        {topics.map((topic, index) => (
                          <div key={index} className="flex items-center gap-2 p-3 bg-accent/50 rounded-lg">
                            <span className="text-sm font-medium">{topic}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="quiz">
            <div className="text-center py-12">
              <Brain className="w-16 h-16 mx-auto mb-4 text-primary" />
              <h2 className="text-2xl font-bold mb-4">UPSC Practice Quizzes</h2>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Test your knowledge with our comprehensive UPSC quiz system. Choose from topic-wise, subject-wise, or full syllabus tests.
              </p>
              <Link to="/upsc/quiz">
                <Button size="lg">Start Quiz</Button>
              </Link>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Upsc;
