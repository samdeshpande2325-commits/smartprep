import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, BookOpen, Users, Award, Shield, FileText } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { useAuth } from "@/contexts/AuthContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout, isTeacher } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // Filter navigation based on user role
  const allNavigation = [
    { name: "Home", href: "/", icon: BookOpen },
    { name: "Exam Prep", href: "/exam-prep", icon: Award, hideForTeacher: true },
    { name: "Blogs", href: "/blogs", icon: Users },
    { 
      name: isTeacher ? "Admin Dashboard" : "Assignments", 
      href: "/plagiarism", 
      icon: Shield 
    },
    { name: "MCQ Gen", href: "/mcq-generator", icon: FileText },
  ];

  // Exam specific links mapping
  const examLinks: { [key: string]: { name: string, href: string } } = {
    pgcet: { name: "PGCET Prep", href: "/pgcet" },
    kcet: { name: "KCET Prep", href: "/kcet" },
    jee: { name: "JEE Prep", href: "/jee" },
    gate: { name: "GATE Prep", href: "/gate" },
    cat: { name: "CAT Prep", href: "/cat" },
    neet: { name: "NEET Prep", href: "/neet" },
    upsc: { name: "UPSC Prep", href: "/upsc" },
  };

  // Filter out items that should be hidden for teachers
  const baseNavigation = allNavigation.filter(item => !(isTeacher && item.hideForTeacher));
  
  // Create navigation list with potential exam-specific link
  const navigation = [...baseNavigation];
  
  if (user?.selectedExam && examLinks[user.selectedExam]) {
    const examLink = examLinks[user.selectedExam];
    // Add exam link after Home
    navigation.splice(1, 0, { name: examLink.name, href: examLink.href, icon: Award });
    // Remove general Exam Prep if specific one is added
    const examPrepIndex = navigation.findIndex(n => n.name === "Exam Prep");
    if (examPrepIndex !== -1) {
      navigation.splice(examPrepIndex, 1);
    }
  }

  const userNavigation = [
    { name: "Dashboard", href: "/progress", icon: Award },
  ];


  
  const handleLogout = async () => {
    try {
      await logout();
      setIsOpen(false);
      navigate('/auth'); // Redirect to login page
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-card/95 backdrop-blur-md border-b border-border shadow-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Left: Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center transition-transform duration-200 group-hover:-translate-y-0.5 shadow-soft">
                <BookOpen className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground tracking-tight">
                Smart Prep
              </span>
            </Link>
          </div>

          {/* Center: Desktop Navigation */}
          <div className="hidden md:flex flex-1 justify-center items-center px-4">
            <div className="flex items-center space-x-1 lg:space-x-2 bg-muted/30 p-1 rounded-xl">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                      isActive
                        ? "bg-primary text-primary-foreground shadow-soft"
                        : "text-muted-foreground hover:text-primary hover:bg-accent"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{item.name}</span>
                  </Link>
                );
              })}

              {/* User Dashboard - Only for logged-in students (not teachers) */}
              {user && !isTeacher && userNavigation.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                      isActive
                        ? "bg-primary text-primary-foreground shadow-soft"
                        : "text-muted-foreground hover:text-primary hover:bg-accent"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{item.name}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Right: Actions & Auth */}
          <div className="hidden md:flex items-center space-x-2 lg:space-x-4">
            <ThemeToggle />
            
            {user ? (
              <div className="flex items-center space-x-3 ml-2 pl-4 border-l border-border">
                <div className="flex flex-col items-end mr-1">
                  <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">User</span>
                  <span className="text-sm font-semibold text-foreground leading-tight">
                    {user.name}
                  </span>
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={handleLogout}
                  className="rounded-lg border-muted-foreground/20 hover:bg-destructive hover:text-destructive-foreground hover:border-destructive transition-all duration-200"
                >
                  Logout
                </Button>
              </div>
            ) : (
              <Link to="/auth">
                <Button variant="default" size="sm" className="px-6 font-semibold rounded-lg shadow-soft">
                  Get Started
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-card border-t border-border">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-primary hover:bg-accent"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              );
            })}

            {/* User Dashboard - Mobile (Only for students, not teachers) */}
            {user && !isTeacher && userNavigation.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-primary hover:bg-accent"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              );
            })}
          </div>

          <div className="px-3 py-3 border-t border-border space-y-2">
            <ThemeToggle />
            {user ? (
              <>
                <div className="text-sm text-muted-foreground px-2">
                  {user.name}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={handleLogout}
                >
                  Logout
                </Button>
              </>
            ) : (
              <Link to="/auth" onClick={() => setIsOpen(false)}>
                <Button variant="hero" size="sm" className="w-full">
                  Get Started
                </Button>
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;