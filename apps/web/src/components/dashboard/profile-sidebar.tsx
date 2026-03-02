import { Briefcase, MapPin, Clock, CalendarDays, ExternalLink, Mail, ChevronRight } from "lucide-react";

export function ProfileSidebar() {
  return (
    <div className="w-full lg:w-96 space-y-6">
      {/* Profile Card */}
      <div className="p-6 rounded-3xl bg-card border border-white/5 space-y-6 relative overflow-hidden group hover:border-primary/20 transition-all duration-300">
        <div className="absolute top-0 right-0 p-4">
          <span className="bg-primary/10 text-primary border border-primary/20 text-[10px] font-black uppercase px-2 py-1 rounded-lg">Verified</span>
        </div>

        <div className="flex flex-col items-center gap-4 text-center">
          <div className="w-24 h-24 rounded-3xl bg-linear-to-tr from-primary to-violet-400 p-[3px] shadow-xl shadow-primary/20">
            <div className="w-full h-full rounded-[21px] bg-card flex items-center justify-center text-4xl font-black">JR</div>
          </div>
          <div>
            <h2 className="text-2xl font-black tracking-tight flex items-center justify-center gap-2">
              Jake Richards <span className="bg-primary/10 text-primary text-[10px] font-bold uppercase px-2 py-0.5 rounded-full">Pro</span>
            </h2>
            <p className="text-muted-foreground font-medium">Senior Solutions Architect</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs">
          {[
            { label: "Location", value: "London, UK", icon: MapPin },
            { label: "Timezone", value: "UTC+1 (BST)", icon: Clock },
            { label: "Available", value: "Immediate", icon: CalendarDays },
            { label: "Position", value: "Remote/Hybrid", icon: Briefcase },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-muted/30 p-3 rounded-2xl flex items-center gap-2"
            >
              <item.icon
                size={14}
                className="text-primary"
              />
              <div>
                <p className="text-muted-foreground font-medium">{item.label}</p>
                <p className="font-bold">{item.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <p className="text-xs font-black text-muted-foreground uppercase tracking-wider px-1">Top Skills</p>
          <div className="flex flex-wrap gap-2">
            {["Next.js", "TypeScript", "Node.js", "Python", "Docker", "AWS"].map((skill) => (
              <span
                key={skill}
                className="bg-muted/50 border px-3 py-1.5 rounded-xl text-xs font-bold hover:bg-primary/10 transition-colors cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="flex gap-2">
          <button className="flex-1 bg-primary text-primary-foreground font-bold py-3 px-4 rounded-2xl hover:opacity-90 transition-all flex items-center justify-center gap-2 text-sm shadow-lg shadow-primary/20">
            <Mail size={16} /> Contact
          </button>
          <button className="flex-1 bg-muted font-bold py-3 px-4 rounded-2xl hover:bg-muted/80 transition-all flex items-center justify-center gap-2 text-sm">Resume Match</button>
        </div>
      </div>

      {/* Experience History */}
      <div className="p-6 rounded-3xl bg-card border border-white/5 space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-black uppercase tracking-wider text-muted-foreground">Recent Experience</h3>
          <button className="text-xs font-black uppercase text-primary hover:underline">View all</button>
        </div>

        <div className="space-y-4">
          {[
            { company: "Vercel", role: "Sr. Frontend Dev", date: "2023 - Present" },
            { company: "Stripe", role: "Software Engineer", date: "2021 - 2023" },
          ].map((exp, idx) => (
            <div
              key={idx}
              className="flex items-center gap-4 group cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-muted/50 flex items-center justify-center font-bold text-xs ring-1 ring-white/5">{exp.company[0]}</div>
              <div className="flex-1">
                <p className="font-bold text-sm tracking-tight">{exp.role}</p>
                <p className="text-xs text-muted-foreground font-medium">
                  {exp.company} • {exp.date}
                </p>
              </div>
              <ChevronRight
                size={14}
                className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
