import { Assignment } from "@/types/plagiarism";

export const getDailyAssignments = (selectedExam: string): Assignment[] => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(23, 59, 59, 999);
  
  const dueDate = tomorrow.toISOString();
  const createdAt = today.toISOString();

  const curatedPool: { [key: string]: Omit<Assignment, "id" | "createdAt" | "dueDate" | "examCategory">[] } = {
    "JEE": [
      {
        title: "Calculus: Limits and Continuity",
        description: "Practice set on advanced limits involving L'Hopital's rule and squeeze theorem.",
        type: "text",
        instructions: "Solve the following 5 problems:\n1. lim x->0 (sin x / x)\n2. lim x->inf (1 + 1/x)^x\n3. Determine the continuity of f(x) = |x| at x=0.\n4. Solve lim x->0 (e^x - 1)/x\n5. lim x->pi/2 (tan x / (1/(cos x)))",
        createdBy: "system",
        maxScore: 100
      },
      {
        title: "Organic Chemistry: Hydrocarbons",
        description: "Reaction mechanisms for Alkanes and Alkenes.",
        type: "text",
        instructions: "Explain the mechanism of Markovnikov addition of HBr to Propene. Include the formation of the carbocation intermediate.",
        createdBy: "system",
        maxScore: 100
      }
    ],
    "NEET": [
      {
        title: "Biology: Cell Cycle and Division",
        description: "Detailed study of Mitosis and Meiosis phases.",
        type: "text",
        instructions: "Describe the events occurring during the Pachynema stage of Prophase I in Meiosis. Why is crossing over significant for genetic diversity?",
        createdBy: "system",
        maxScore: 100
      },
      {
        title: "Physics: Optics and Ray Diagrams",
        description: "Conceptual problems on Refraction and Total Internal Reflection.",
        type: "text",
        instructions: "Define Critical Angle. Calculate the critical angle for a glass-air interface where the refractive index of glass is 1.5.",
        createdBy: "system",
        maxScore: 100
      }
    ],
    "GATE": [
      {
        title: "OS: Process Synchronization",
        description: "Analysis of the Producer-Consumer problem.",
        type: "code",
        codeLanguage: "c",
        instructions: "Write a pseudocode solution for the Producer-Consumer problem using semaphores (empty, full, mutex). Explain how it prevents race conditions.",
        createdBy: "system",
        maxScore: 100
      },
      {
        title: "Algorithms: Dynamic Programming",
        description: "Optimization of the Longest Common Subsequence problem.",
        type: "code",
        codeLanguage: "javascript",
        instructions: "Implement the LCS algorithm. Given two strings 'ABCBDAB' and 'BDCABA', what is the length of their LCS?",
        createdBy: "system",
        maxScore: 100
      }
    ],
    "CAT": [
      {
        title: "VARC: Critical Reasoning",
        description: "Argument analysis and inference drawing.",
        type: "text",
        instructions: "Read the short passage on 'Digital Privacy' and identify the primary assumption made by the author. Is the argument valid if users opt-in to data sharing?",
        createdBy: "system",
        maxScore: 100
      },
      {
        title: "QA: Quantitative Aptitude",
        description: "Problems on Time, Speed, and Distance.",
        type: "text",
        instructions: "A train travels at 60 km/h and crosses a platform in 30 seconds. If the length of the train is 200m, find the length of the platform.",
        createdBy: "system",
        maxScore: 100
      }
    ],
    "UPSC": [
      {
        title: "GS: Indian Constitution",
        description: "Essay on the separation of powers.",
        type: "text",
        instructions: "Discuss the 'Doctrine of Basic Structure' as propounded by the Supreme Court in the Kesavananda Bharati case. How does it protect the sanctity of the Constitution?",
        createdBy: "system",
        maxScore: 100
      }
    ],
    "PGCET": [
      {
        title: "Logical Reasoning: Syllogisms",
        description: "Venn diagram based reasoning.",
        type: "text",
        instructions: "Statements: All cats are animals. All animals are mammals. Conclusion: Are all cats mammals? Explain using a Venn diagram.",
        createdBy: "system",
        maxScore: 100
      }
    ],
    "KCET": [
      {
        title: "KCET Physics: Common MCQ Patterns",
        description: "Focus on speed and accuracy for Physics problems.",
        type: "text",
        instructions: "Identify the top 5 most repeated topics in KCET Physics over the last 10 years. Provide a brief summary of one key formula for each.",
        createdBy: "system",
        maxScore: 100
      },
      {
        title: "KCET Mathematics: Calculus Shortcuts",
        description: "Fast-solving techniques for Differentiation and Integration.",
        type: "text",
        instructions: "Solve the following 10 integration problems using shortcut methods (less than 1 minute each). Upload your working steps.",
        createdBy: "system",
        maxScore: 100
      }
    ],
    "General": [
      {
        title: "Essay: The Impact of AI on Learning",
        description: "Personal opinion piece on modern trends.",
        type: "text",
        instructions: "Write a 300-word essay on how AI tools like ChatGPT are changing the ways students learn and teachers teach. Is it a net positive or negative?",
        createdBy: "system",
        maxScore: 100
      }
    ]
  };

  const examKey = (selectedExam && curatedPool[selectedExam.toUpperCase()]) 
    ? selectedExam.toUpperCase() 
    : (selectedExam && curatedPool[selectedExam]) 
      ? selectedExam 
      : "General";
      
  const assignmentsForExam = curatedPool[examKey] || curatedPool["General"];

  // Use the day of the year to pick an assignment so it feels different each day
  const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24));
  const dayIndex = dayOfYear % assignmentsForExam.length;
  const selectedAssignment = assignmentsForExam[dayIndex];

  return [
    {
      ...selectedAssignment,
      id: `daily-${examKey}-${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`,
      createdAt,
      dueDate,
      examCategory: examKey
    } as Assignment
  ];
};
