import { Building2, Users, GraduationCap } from 'lucide-react';
import CategoryCard from '../components/CategoryCard';

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
      <div className="text-center mb-16 max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
          Learniz Platform Tutorials
        </h1>
        <p className="text-lg text-slate-600">
          Master every feature of Learniz. Choose a portal below to find step-by-step video guides tailored for your role.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        <CategoryCard
          title="Institute Portal Videos"
          description="Guides for administrators on managing departments, academic years, and institution-wide settings."
          icon={Building2}
          to="/category/institute"
          colorClass="bg-blue-500 shadow-blue-500/20"
        />
        <CategoryCard
          title="Faculty Portal Videos"
          description="Tutorials for teachers on taking attendance, managing classrooms, and uploading resources."
          icon={Users}
          to="/category/faculty"
          colorClass="bg-emerald-500 shadow-emerald-500/20"
        />
        <CategoryCard
          title="Student Portal Videos"
          description="Walkthroughs for students to check grades, track attendance, and access assignments."
          icon={GraduationCap}
          to="/category/student"
          colorClass="bg-violet-500 shadow-violet-500/20"
        />
      </div>
    </div>
  );
}
