import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, 
  Upload, 
  Settings, 
  RotateCcw, 
  Download, 
  CheckCircle2, 
  AlertCircle,
  Loader2,
  BookOpen,
  ArrowRight,
  Plus
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { toast } from 'sonner';
import { generateMCQs } from '@/services/geminiService';
import { Question } from '@/data/questionBank';
import * as pdfjsLib from 'pdfjs-dist';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

// Try to use a CDN that is more reliable, or fallback to the local one if possible
const PDF_WORKER_URL = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;
pdfjsLib.GlobalWorkerOptions.workerSrc = PDF_WORKER_URL;

const MCQGenerator = () => {
  const [inputText, setInputText] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isParsingPDF, setIsParsingPDF] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [config, setConfig] = useState({
    count: 5,
    difficulty: "Medium" as "Easy" | "Medium" | "Hard"
  });
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<{ data: string; name: string; mimeType: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      toast.error("Please upload a PDF file");
      return;
    }

    setIsParsingPDF(true);
    try {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = (event.target?.result as string).split(',')[1];
        setUploadedFile({
          data: base64,
          name: file.name,
          mimeType: file.type
        });
        setInputText(`PDF Attached: ${file.name}\n\nThis document will be processed directly by the AI for maximum accuracy.`);
        toast.success("PDF uploaded and ready!");
        setIsParsingPDF(false);
      };
      reader.onerror = () => {
        toast.error("Failed to read PDF file.");
        setIsParsingPDF(false);
      };
      reader.readAsDataURL(file);
    } catch (error: any) {
      console.error("PDF upload error:", error);
      toast.error("Failed to upload PDF.");
      setIsParsingPDF(false);
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleGenerate = async () => {
    if (!inputText.trim()) {
      toast.error("Please provide some text or upload a PDF to generate questions.");
      return;
    }

    setIsGenerating(true);
    setQuestions([]);
    
    try {
      const generatedQuestions = await generateMCQs(
        inputText, 
        config.count, 
        config.difficulty,
        uploadedFile ? { data: uploadedFile.data, mimeType: uploadedFile.mimeType } : undefined
      );
      setQuestions(generatedQuestions);
      setUserAnswers({});
      setShowResults(false);
      toast.success(`Generated ${generatedQuestions.length} questions!`);
    } catch (error: any) {
      toast.error(error.message || "Failed to generate questions");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleExportPDF = () => {
    if (questions.length === 0) return;

    const doc = new jsPDF();
    doc.setFontSize(20);
    doc.text("Generated MCQ Test", 14, 22);
    
    doc.setFontSize(12);
    doc.setTextColor(100);
    doc.text(`Difficulty: ${config.difficulty} | Total Questions: ${questions.length}`, 14, 30);
    
    let yPos = 40;

    questions.forEach((q, index) => {
      if (yPos > 250) {
        doc.addPage();
        yPos = 20;
      }
      
      doc.setFont("helvetica", "bold");
      const splitQuestion = doc.splitTextToSize(`${index + 1}. ${q.question}`, 180);
      doc.text(splitQuestion, 14, yPos);
      yPos += (splitQuestion.length * 7);

      doc.setFont("helvetica", "normal");
      q.options.forEach((opt, optIndex) => {
        const char = String.fromCharCode(65 + optIndex);
        doc.text(`${char}) ${opt}`, 20, yPos);
        yPos += 7;
      });
      
      yPos += 5;
    });

    // Add Answer Key on new page
    doc.addPage();
    doc.setFontSize(18);
    doc.text("Answer Key & Explanations", 14, 22);
    
    yPos = 35;
    questions.forEach((q, index) => {
      if (yPos > 250) {
        doc.addPage();
        yPos = 20;
      }
      doc.setFont("helvetica", "bold");
      doc.text(`Q${index + 1}: ${String.fromCharCode(65 + q.correctAnswer)}`, 14, yPos);
      yPos += 7;
      doc.setFont("helvetica", "italic");
      doc.setFontSize(10);
      const splitExp = doc.splitTextToSize(`Explanation: ${q.explanation}`, 170);
      doc.text(splitExp, 20, yPos);
      yPos += (splitExp.length * 5) + 5;
      doc.setFontSize(12);
    });

    doc.save("generated_mcqs.pdf");
    toast.success("PDF exported successfully!");
  };

  const handleReset = () => {
    setInputText("");
    setQuestions([]);
    setUserAnswers({});
    setShowResults(false);
    setUploadedFile(null);
    toast.info("Cleared all inputs");
  };

  const handleOptionSelect = (qIdx: number, oIdx: number) => {
    if (showResults) return;
    setUserAnswers(prev => ({
      ...prev,
      [qIdx]: oIdx
    }));
  };

  const handleCheckAnswers = () => {
    if (Object.keys(userAnswers).length === 0) {
      toast.error("Please answer at least one question!");
      return;
    }
    setShowResults(true);
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-5xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="default" className="mb-4 bg-gradient-primary border-0 text-white">AI Powered</Badge>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4 bg-gradient-to-r from-primary via-purple-500 to-blue-600 bg-clip-text text-transparent">
              Smart MCQ Generator
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Transform any text or PDF document into high-quality multiple choice questions instantly using advanced AI.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Input Panel */}
          <motion.div 
            className="lg:col-span-12"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="p-6 border-2 border-primary/10 shadow-xl bg-card/50 backdrop-blur-sm">
              <div className="flex flex-col space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <FileText className="w-5 h-5 text-primary" />
                    </div>
                    <h2 className="text-xl font-semibold">Content Input</h2>
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isParsingPDF || isGenerating}
                      className="gap-2"
                    >
                      {isParsingPDF ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                      Upload PDF
                    </Button>
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      className="hidden" 
                      accept=".pdf" 
                      onChange={handleFileUpload} 
                    />
                    <Button variant="ghost" size="sm" onClick={handleReset} className="text-destructive hover:bg-destructive/10">
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Reset
                    </Button>
                  </div>
                </div>

                <Textarea
                  placeholder="Paste your study material, article, or notes here..."
                  className="min-h-[200px] text-lg resize-none focus-visible:ring-primary border-2"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end p-4 bg-accent/50 rounded-xl border border-border">
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                      <Settings className="w-3 h-3" />
                      Number of Questions
                    </Label>
                    <div className="flex items-center space-x-4 pt-2">
                      <Slider
                        value={[config.count]}
                        min={1}
                        max={15}
                        step={1}
                        onValueChange={(val) => setConfig({ ...config, count: val[0] })}
                        className="flex-1"
                      />
                      <span className="font-mono font-bold text-primary w-8">{config.count}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                      <BookOpen className="w-3 h-3" />
                      Difficulty Level
                    </Label>
                    <Select 
                      value={config.difficulty} 
                      onValueChange={(val: any) => setConfig({ ...config, difficulty: val })}
                    >
                      <SelectTrigger className="bg-background">
                        <SelectValue placeholder="Select difficulty" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Easy">Easy</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="Hard">Hard</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button 
                    className="w-full h-12 shadow-lg hover:shadow-primary/25 transition-all group bg-gradient-primary text-white border-0"
                    onClick={handleGenerate}
                    disabled={isGenerating || !inputText}
                  >
                    {isGenerating ? (
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    ) : (
                      <Plus className="w-5 h-5 mr-2 group-hover:rotate-90 transition-transform" />
                    )}
                    Generate Questions
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Results Section */}
          <AnimatePresence>
            {questions.length > 0 && (
              <motion.div 
                className="lg:col-span-12 space-y-6 mt-8"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold flex items-center gap-2">
                    <CheckCircle2 className="w-6 h-6 text-green-500" />
                    Generated Questions
                  </h2>
                  <Button variant="outline" className="gap-2 border-primary/20 hover:bg-primary/5" onClick={handleExportPDF}>
                    <Download className="w-4 h-4" />
                    Export as PDF
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {questions.map((q, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                    >
                      <Card className="p-6 h-full flex flex-col border-none shadow-md bg-card/40 hover:bg-card/60 transition-colors">
                        <div className="flex justify-between items-start mb-4">
                          <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold text-sm">
                            {idx + 1}
                          </span>
                          <Badge variant="secondary" className="text-[10px] uppercase">{q.topic}</Badge>
                        </div>
                        
                        <p className="text-lg font-medium mb-6 leading-relaxed">
                          {q.question}
                        </p>
                        
                        <div className="space-y-3 mt-auto">
                          {q.options.map((opt, oIdx) => {
                            const isSelected = userAnswers[idx] === oIdx;
                            const isCorrect = oIdx === q.correctAnswer;
                            const isWrong = isSelected && !isCorrect;
                            
                            let variantClass = "bg-background border-border hover:border-primary/50 cursor-pointer";
                            if (showResults) {
                              if (isCorrect) variantClass = "bg-green-500/10 border-green-500/50 text-green-700 dark:text-green-400 font-medium cursor-default";
                              else if (isWrong) variantClass = "bg-red-500/10 border-red-500/50 text-red-700 dark:text-red-400 cursor-default";
                              else variantClass = "bg-background border-border opacity-50 cursor-default";
                            } else if (isSelected) {
                              variantClass = "bg-primary/10 border-primary text-primary font-medium cursor-pointer";
                            }

                            return (
                              <div 
                                key={oIdx}
                                onClick={() => handleOptionSelect(idx, oIdx)}
                                className={`p-3 rounded-lg border text-sm transition-all flex items-center gap-3 ${variantClass}`}
                              >
                                <span className={`flex items-center justify-center w-6 h-6 rounded-full border text-[10px] font-bold ${
                                  isSelected ? "bg-primary text-primary-foreground border-primary" : "border-muted-foreground/30"
                                }`}>
                                  {String.fromCharCode(65 + oIdx)}
                                </span>
                                {opt}
                                {showResults && isCorrect && <CheckCircle2 className="w-4 h-4 ml-auto text-green-500" />}
                                {showResults && isWrong && <AlertCircle className="w-4 h-4 ml-auto text-red-500" />}
                              </div>
                            );
                          })}
                        </div>
                        
                        {showResults && (
                          <motion.div 
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className="mt-6 flex items-start gap-2 p-3 bg-blue-500/5 rounded-lg border border-blue-500/10"
                          >
                            <AlertCircle className="w-4 h-4 text-blue-500 mt-1 shrink-0" />
                            <p className="text-xs text-muted-foreground italic leading-tight">
                              {q.explanation}
                            </p>
                          </motion.div>
                        )}
                      </Card>
                    </motion.div>
                  ))}
                </div>

                {!showResults && (
                  <div className="flex justify-center pt-8">
                    <Button 
                      size="lg" 
                      className="px-8 bg-gradient-primary border-0 text-white shadow-xl hover:shadow-primary/30"
                      onClick={handleCheckAnswers}
                    >
                      Check My Answers
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                )}

                <div className="flex justify-center pt-8">
                  <Button variant="ghost" size="lg" className="text-muted-foreground hover:text-primary gap-2">
                    Need more questions? Scroll up to generate again
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Empty State */}
          {!isGenerating && questions.length === 0 && (
            <div className="lg:col-span-12 py-20 text-center flex flex-col items-center">
              <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-6">
                <BookOpen className="w-10 h-10 text-muted-foreground/50" />
              </div>
              <h3 className="text-xl font-medium text-muted-foreground">Ready to generate some magic?</h3>
              <p className="text-muted-foreground mt-2 max-w-sm mx-auto">
                Upload a file or paste your text above and click generate to see the AI magic.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MCQGenerator;
