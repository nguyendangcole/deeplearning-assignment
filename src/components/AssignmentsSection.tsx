import { ArrowRight } from 'lucide-react';
import { ASSIGNMENTS } from '../data';
import { ViewType } from '../types';

interface AssignmentsSectionProps {
  onNavigateView: (view: ViewType) => void;
}

export default function AssignmentsSection({ onNavigateView }: AssignmentsSectionProps) {
  return (
    <section id="assignments" className="w-full py-12 lg:py-16 bg-[#faf8ff]">
      <div className="max-w-[1140px] mx-auto px-4 lg:px-8 space-y-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div className="space-y-1.5">
            <span className="font-mono text-[11px] text-[#0037b0] font-semibold uppercase tracking-wider block">
              Course Work
            </span>
            <h2 className="font-serif text-[28px] text-[#131b2e] font-medium tracking-tight">
              Assignments
            </h2>
            <p className="text-[15px] text-[#434655] max-w-[68ch]">
              Three core course assignments for Deep Learning and Its Applications (CO3133).
            </p>
          </div>
          <span className="font-mono text-[11px] text-[#515f74]">
            Semester 261
          </span>
        </div>

        {/* 3 Streamlined Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ASSIGNMENTS.map((asg) => (
            <div
              key={asg.id}
              className="bg-white p-6 rounded-xl border border-[#eaedff] shadow-xs flex flex-col justify-between hover:shadow-md hover:border-[#d0d7ff] transition-all group"
            >
              <div className="space-y-3">
                <span className="font-mono text-[12px] text-[#0037b0] uppercase font-semibold block">
                  {asg.number}
                </span>

                <h3 className="text-[17px] font-semibold text-[#131b2e] group-hover:text-[#0037b0] transition-colors leading-snug">
                  {asg.title}
                </h3>
                
                <p className="text-[13px] text-[#515f74] leading-relaxed">
                  {asg.subtitle}
                </p>

                {asg.id === 'asg-01' && (
                  <div className="pt-3 border-t border-[#f2f3ff] flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
                    <span className="px-2 py-0.5 bg-[#eef4ff] text-[#0037b0] rounded font-semibold">
                      Report (29p)
                    </span>
                    <span className="px-2 py-0.5 bg-[#eef4ff] text-[#0037b0] rounded font-semibold">
                      Slides (13p)
                    </span>
                    <a
                      href="https://youtu.be/aOAxYFO0zQs"
                      target="_blank"
                      rel="noreferrer"
                      className="px-2 py-0.5 bg-[#ff0000]/10 text-[#c00] hover:bg-[#ff0000]/20 rounded font-semibold transition-colors inline-flex items-center gap-0.5"
                    >
                      <span>YouTube Video</span>
                      <span>↗</span>
                    </a>
                  </div>
                )}

                {asg.id === 'asg-02' && (
                  <div className="pt-3 border-t border-[#f2f3ff] flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
                    <span className="px-2 py-0.5 bg-[#eef4ff] text-[#0037b0] rounded font-semibold">
                      SUN RGB-D (10,335 Pairs)
                    </span>
                    <span className="px-2 py-0.5 bg-[#eef4ff] text-[#0037b0] rounded font-semibold">
                      Depth Anything V2
                    </span>
                    <a
                      href="https://github.com/nguyendangcole/deeplearning-assignment/tree/main/assignment2"
                      target="_blank"
                      rel="noreferrer"
                      className="px-2 py-0.5 bg-[#1e293b]/10 text-[#1e293b] hover:bg-[#1e293b]/20 rounded font-semibold transition-colors inline-flex items-center gap-0.5"
                    >
                      <span>GitHub Repo</span>
                      <span>↗</span>
                    </a>
                  </div>
                )}

                {asg.id === 'asg-03' && (
                  <div className="pt-3 border-t border-[#f2f3ff] flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
                    <span className="px-2 py-0.5 bg-[#eef4ff] text-[#0037b0] rounded font-semibold">
                      MM-IMDb (25,945 Pairs)
                    </span>
                    <a
                      href={`${((import.meta as any).env?.BASE_URL || '/').replace(/\/$/, '')}/Murph_A3_Report.pdf`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-2 py-0.5 bg-[#eef4ff] text-[#0037b0] hover:bg-[#dce7ff] rounded font-semibold transition-colors inline-flex items-center gap-0.5"
                    >
                      <span>Report (PDF)</span>
                      <span>↗</span>
                    </a>
                    <a
                      href={`${((import.meta as any).env?.BASE_URL || '/').replace(/\/$/, '')}/Murph_A3_slide.pdf`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-2 py-0.5 bg-[#eef4ff] text-[#0037b0] hover:bg-[#dce7ff] rounded font-semibold transition-colors inline-flex items-center gap-0.5"
                    >
                      <span>Slides (PDF)</span>
                      <span>↗</span>
                    </a>
                    <a
                      href="https://youtu.be/nVeZtc6xXV4"
                      target="_blank"
                      rel="noreferrer"
                      className="px-2 py-0.5 bg-[#ff0000]/10 text-[#c00] hover:bg-[#ff0000]/20 rounded font-semibold transition-colors inline-flex items-center gap-0.5"
                    >
                      <span>YouTube Video</span>
                      <span>↗</span>
                    </a>
                    <a
                      href="https://github.com/nguyendangcole/deeplearning-assignment/tree/main/assignment3"
                      target="_blank"
                      rel="noreferrer"
                      className="px-2 py-0.5 bg-[#1e293b]/10 text-[#1e293b] hover:bg-[#1e293b]/20 rounded font-semibold transition-colors inline-flex items-center gap-0.5"
                    >
                      <span>GitHub Repo</span>
                      <span>↗</span>
                    </a>
                  </div>
                )}
              </div>

              {/* Action Button: View Assignment */}
              <div className="pt-6 mt-2">
                <button
                  onClick={() => {
                    onNavigateView(asg.viewKey);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full inline-flex items-center justify-center space-x-2 px-4 py-2.5 bg-[#e2e7ff] hover:bg-[#0037b0] hover:text-white text-[#0037b0] rounded-lg text-[13px] font-semibold transition-colors cursor-pointer"
                >
                  <span>View Assignment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
