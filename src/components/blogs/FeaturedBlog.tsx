import { useState, useEffect } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getAllBlogs } from "@/hooks/lib/blogUtils";
import { Blog } from "@/types/blog";

// Dummy full content for each blog article
const blogArticles: Record<number, { title: string; content: string; author: string }> = {
	1: {
		title: "Mastering PGCET Karnataka 2026: Strategy Guide",
		content:
			"Karnataka PGCET 2026 is around the corner. Focusing on fundamentals and previous year question papers is the key. For MBA candidates, proficiency in Proficiency in English, General Knowledge, Reasoning and General Intelligence, and Quantitative Analysis is essential. MCA aspirants should focus on Mathematics, Logical Reasoning, and Computer Awareness. Consistency in practice and regular mock tests conducted by KEA style platforms like Smart Prep will give you the edge. Start your preparation early to cover the vast syllabus comprehensively. Analyze your mock test results to identify and strengthen weak areas. Develop a balanced study plan that gives equal weight to all sections. Stay updated with the latest KEA notifications through official channels. Remember that speed and accuracy are equally important in this competitive exam.",
		author: "Editorial Team",
	},
	2: {
		title: "Final Countdown for JEE Main 2026 April Session",
		content:
			"As the registration for JEE Main 2024 Session 2 closes, it's time to shift to revision mode. Focus on high-weightage topics in Physics, Chemistry, and Mathematics. Daily mock tests and analysis should be your primary activity now. Ensure that you have a deep understanding of core concepts rather than just memorizing formulas. Practice solving problems under timed conditions to improve your speed and accuracy. Review all your previous mistakes from mock tests to avoid repeating them in the actual exam. Maintain a healthy lifestyle with adequate sleep and nutritious food for optimal mental performance. Stay positive and believe in your preparation to manage exam-day stress effectively. Focus on quick revision notes for last-minute review of important concepts. Remember that every mark counts in this highly competitive exam.",
		author: "Prof. Rajesh Kumar",
	},
	3: {
		title: "Mental Preparation for NEET UG 2026",
		content:
			"NEET UG 2026 is one of the most stressful exams. Prioritizing mental well-being alongside rigorous study schedules is crucial. Practice mindfulness, take breaks, and reach out for support if needed to manage pressure. Recognize early signs of burnout and address them proactively to maintain consistent preparation quality. Establish a supportive study environment that minimizes distractions and enhances focus. Engage in light physical activities to reduce stress levels and improve overall cognitive function. Maintain regular sleep patterns to ensure your brain is well-rested for optimal information retention. Focus on positive visualization techniques to build confidence and reduce exam-day anxiety. Connect with peers who share similar goals to provide mutual encouragement and support. Remember that a calm mind is essential for performing your best in high-pressure situations.",
		author: "Dr. Priya Sharma",
	},
	4: {
		title: "Latest EdTech Innovations in 2026",
		content:
			"Explore how technology is transforming learning and exam prep in 2026. From AI tutors to adaptive learning platforms, technology is making learning more personalized and effective. Virtual reality classrooms are creating immersive learning experiences for complex concepts. Gamification elements are increasing student engagement and making learning more enjoyable. Data analytics help educators identify student weaknesses and customize interventions accordingly. Blockchain technology is being used to verify credentials and create portable learning records. Mobile learning apps enable students to study anytime, anywhere at their convenience. The integration of IoT devices is creating smart classrooms with enhanced interactive capabilities.",
		author: "Amit Verma",
	},
	5: {
		title: "Success Story: How Arnav Cracked Karnataka PGCET 2025",
		content:
			"Arnav's story is a testament to the power of consistent preparation. Despite working 9 to 5, he managed to secure a top rank in PGCET 2025 by dedicating 3 hours every night and using weekend bootcamps. He focused on high-weightage topics and used adaptive learning platforms like Smart Prep to optimize his study time. His strategy of focusing on conceptual clarity rather than rote learning proved effective. He meticulously analyzed previous years' question patterns to identify frequently asked topics. Regular practice of logical reasoning and quantitative aptitude improved his speed significantly. He joined online communities to discuss complex problems and gain new perspectives. Arnav emphasized the importance of maintaining mental resilience throughout the demanding preparation phase. His achievement demonstrates that with discipline and the right resources, anybody can succeed in competitive exams.",
		author: "Editorial Team",
	},
	6: {
		title: "Pomodoro Technique: Boost Focus in 25-Minute Intervals",
		content:
			"The Pomodoro Technique is a time management method that uses a timer to break work into focused 25-minute intervals, separated by short breaks. This approach helps maintain high levels of focus while preventing mental fatigue. Learn how to implement this technique effectively in your study routine. Choose a single task to focus on during each Pomodoro session. After four Pomodoros, take a longer break of 15-30 minutes to recharge. Eliminate all distractions including phone notifications during your focused intervals. Track completed Pomodoros to measure productivity and identify peak performance times. Adjust interval lengths based on your personal focus capacity and subject complexity. The technique works best when combined with proper planning and task prioritization.",
		author: "Ritika Patel",
	},
	7: {
		title: "GATE 2026/27 Syllabus: Preparing for the Next Cycle",
		content:
			"Analyzing the projected syllabus for GATE 2026. Early birds get the advantage in exams as tough as GATE. We look at core engineering subjects that remain constant and new elective trends. Begin by building a solid foundation in mathematics and general aptitude, which are common across all streams. Focus on understanding fundamental principles deeply before moving on to advanced applications. Regularly solve previous years' papers to get familiar with the exam format and difficulty level. Stay updated with any official KEA or IIT announcements regarding syllabus modifications. Join professional forums to stay informed about the latest trends and resources. Consistent daily study rather than sporadic intensive sessions will lead to better retention. Plan your preparation in phases with dedicated time for learning, practice, and extensive revision.",
		author: "Prof. Manish Tiwari",
	},
	8: {
		title: "Mindfulness Techniques to Beat Exam Anxiety",
		content:
			"Discover practical mindfulness exercises designed specifically for students. Learn breathing techniques, meditation practices, and stress-management strategies that can help you stay calm and focused during exam preparation and on the big day. Practice the 4-7-8 breathing technique to activate your parasympathetic nervous system instantly. Body scan meditation helps identify and release physical tension caused by stress. Mindful walking breaks can refresh your mind between intense study sessions. Visualization exercises build confidence by mentally rehearsing successful exam performance. Keep a gratitude journal to maintain perspective and positive mental state. Progressive muscle relaxation techniques reduce physical symptoms of anxiety effectively.",
		author: "Dr. Aisha Khan",
	},
	9: {
		title: "AI in Learning: How Smart Systems Personalize Preparation",
		content:
			"An in-depth look at how AI is revolutionizing preparation. From adaptive learning algorithms to intelligent tutoring systems, explore how technology is creating personalized learning experiences. Real-world examples and future trends in educational technology. AI-powered assessment tools provide instant feedback and identify learning gaps accurately. Natural language processing enables conversational interfaces for doubt resolution anytime. Predictive analytics help forecast student performance and suggest intervention strategies early. Personalized content recommendations ensure students focus on relevant materials for their level. Automated grading systems free up educators to focus on mentoring and guidance. Ethical considerations around data privacy and algorithmic bias remain important challenges.",
		author: "Rahul Mehta",
	},
	10: {
		title: "The Journey of a Self-Taught Programmer Who Landed at Google",
		content:
			"An inspiring story of determination and self-learning. Follow the journey from writing the first line of code to clearing Google's technical interviews. Includes practical advice on self-study, project building, and interview preparation. Started with free online resources like freeCodeCamp and gradually progressed to advanced topics. Built a portfolio of diverse projects demonstrating problem-solving skills and technical proficiency. Contributed to open-source projects to gain real-world development experience and community recognition. Practiced data structures and algorithms daily on platforms like LeetCode and HackerRank. Networked with professionals through tech meetups and online communities for mentorship. The key was maintaining consistent daily practice and never giving up despite initial rejections.",
		author: "Team LearnWise",
	},
};

export const FeaturedBlog = () => {
	const [openBlogId, setOpenBlogId] = useState<number | null>(null);
	const [blogs, setBlogs] = useState<Blog[]>([]);

	// Load all blogs on mount
	useEffect(() => {
		const allBlogs = getAllBlogs();
		setBlogs(allBlogs);
	}, []);

	if (openBlogId) {
		const selectedBlog = blogs.find(blog => blog.id === openBlogId);
		if (selectedBlog) {
			return (
				<div className="max-w-2xl mx-auto py-10 px-4 animate-fade-in">
					<Button
						variant="link"
						onClick={() => setOpenBlogId(null)}
						className="mb-4 p-0 h-auto"
					>
						← Back to Blogs
					</Button>
					<h1 className="text-3xl font-bold mb-4">{selectedBlog.title}</h1>
					<div className="text-muted-foreground mb-2">By {selectedBlog.author}</div>
					<img
						src={selectedBlog.image}
						alt={selectedBlog.title}
						className="w-full rounded-lg mb-6"
					/>
					<div className="text-lg whitespace-pre-wrap">{selectedBlog.content}</div>
					{selectedBlog.isUserCreated && (
						<div className="mt-6 p-4 bg-accent/30 rounded-lg flex items-center gap-2">
							<Sparkles className="w-5 h-5 text-primary" />
							<span className="text-sm">Community Contribution</span>
						</div>
					)}
				</div>
			);
		}
	}

	// Display all blogs
	const featuredBlogs = blogs;

	return (
		<div className="mb-16 space-y-12">
			{featuredBlogs.map((featuredBlog) => (
				<Card
					key={featuredBlog.id}
					className="border-0 shadow-strong overflow-hidden"
				>
					<div className="grid md:grid-cols-2 gap-0">
						<div className="aspect-video md:aspect-auto bg-gradient-card overflow-hidden">
							<img
								src={featuredBlog.image}
								alt={featuredBlog.title}
								className="w-full h-full object-cover"
							/>
						</div>
						<div className="p-8">
							<div className="flex items-center gap-2 mb-4">
								<Badge variant="secondary">
									{featuredBlog.category}
								</Badge>
								{featuredBlog.isUserCreated && (
									<Sparkles className="w-5 h-5 text-primary" />
								)}
							</div>
							<h2 className="text-3xl font-bold text-foreground mb-4 leading-tight">
								{featuredBlog.title}
							</h2>
							<p className="text-muted-foreground text-lg mb-6 leading-relaxed">
								{featuredBlog.excerpt}
							</p>
							<Button
								variant="hero"
								size="lg"
								onClick={() => setOpenBlogId(featuredBlog.id)}
							>
								Read Article
								<ArrowRight className="ml-2 h-5 w-5" />
							</Button>
						</div>
					</div>
				</Card>
			))}
		</div>
	);
};
