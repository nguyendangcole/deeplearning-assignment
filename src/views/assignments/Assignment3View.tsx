import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  ArrowLeft,
  ExternalLink,
  FileText,
  Github,
  Layers,
  Database,
  Cpu,
  GitBranch,
  ShieldCheck,
  Terminal,
  BarChart3,
  AlertCircle,
  HelpCircle,
  Users,
  Video,
  BookOpen,
  CheckCircle2,
  Sparkles,
  Scale,
  Download,
  Presentation,
} from 'lucide-react';
import { COURSE_INFO } from '../../data';
import { ViewType, ModalType } from '../../types';

interface AssignmentViewProps {
  onNavigate: (view: ViewType) => void;
  onOpenModal?: (type: ModalType) => void;
}

const BASE = (import.meta as any).env?.BASE_URL || '/';

function MathBlock({ math }: { math: string }) {
  const html = katex.renderToString(math, { displayMode: true, throwOnError: false });
  return <div className="my-1 overflow-x-auto" dangerouslySetInnerHTML={{ __html: html }} />;
}

function InlineMath({ math }: { math: string }) {
  const html = katex.renderToString(math, { displayMode: false, throwOnError: false });
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

const BENCHMARK_ROWS = [
  { id: 'M1', name: 'M1 · Poster-only (ResNet-18)', th: '0.15', macro: '0.3033', micro: '0.4438', exact: '0.0157', params: '75,671', time: '16.66s' },
  { id: 'M2', name: 'M2 · Plot-only (DistilBERT)', th: '0.30', macro: '0.5791', micro: '0.6577', exact: '0.1673', params: '108,439', time: '12.65s' },
  { id: 'M3', name: 'M3 · Simple Concat Fusion', th: '0.25', macro: '0.6043', micro: '0.6547', exact: '0.1449', params: '200,727', time: '17.75s' },
  { id: 'M4', name: 'M4 · Learned Gated Fusion', th: '0.35', macro: '0.5931', micro: '0.6605', exact: '0.1850', params: '182,744', time: '19.61s' },
  { id: 'A1', name: 'A1 · Fixed 50/50 Gate (Ablation)', th: '0.30', macro: '0.5991', micro: '0.6593', exact: '0.1629', params: '174,487', time: '17.26s' },
];

const FP_FN_ROWS = [
  { model: 'M1 (Poster-only)', tp: '6,453', fp: '12,950', fn: '3,225', avgPred: '4.99' },
  { model: 'M2 (Plot-only)', tp: '6,990', fp: '4,587', fn: '2,688', avgPred: '2.98' },
  { model: 'M3 (Concat)', tp: '7,233', fp: '5,184', fn: '2,445', avgPred: '3.19' },
  { model: 'M4 (Gated)', tp: '6,659', fp: '3,826', fn: '3,019', avgPred: '2.69' },
  { model: 'A1 (Fixed 0.5)', tp: '6,952', fp: '4,459', fn: '2,726', avgPred: '2.93' },
];

const LATENCY_ROWS = [
  { id: 'M1', name: 'Poster-only', headMs: '0.0139 ms', e2eMs: '8.00 ms' },
  { id: 'M2', name: 'Plot-only', headMs: '0.0138 ms', e2eMs: '10.50 ms' },
  { id: 'M3', name: 'Simple Concat Fusion', headMs: '0.0156 ms', e2eMs: '12.88 ms' },
  { id: 'M4', name: 'Learned Gated Fusion', headMs: '0.0183 ms', e2eMs: '12.81 ms' },
  { id: 'A1', name: 'Fixed Gate (50/50)', headMs: '0.0172 ms', e2eMs: '12.88 ms' },
];

export default function Assignment3View({ onNavigate }: AssignmentViewProps) {
  return (
    <div className="min-h-screen bg-[#faf8ff] text-[#131b2e] pb-24">
      {/* Top Breadcrumbs & Navigation Bar */}
      <div className="bg-white border-b border-[#eaedff] sticky top-16 z-30 shadow-xs">
        <div className="max-w-[1140px] mx-auto px-4 lg:px-8 h-14 flex items-center justify-between">
          <button
            onClick={() => onNavigate('home')}
            className="inline-flex items-center space-x-2 text-[13px] font-medium text-[#0037b0] hover:text-[#00257a] transition-colors cursor-pointer group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            <span>Back to Course Overview</span>
          </button>

          <div className="flex items-center space-x-2 text-[12px] font-mono text-[#515f74]">
            <span className="hidden sm:inline">CO3133 / Assignments</span>
            <span className="hidden sm:inline">/</span>
            <span className="font-semibold text-[#131b2e] bg-[#f2f3ff] px-2.5 py-1 rounded">Assignment 03</span>
            <a
              href={`${BASE}Murph_A3_Report.pdf`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-[#0037b0] hover:bg-[#00257a] text-white rounded-md text-[12px] font-medium transition-colors shadow-xs cursor-pointer ml-2"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Report PDF</span>
              <ExternalLink className="w-3 h-3 opacity-80" />
            </a>
            <a
              href={`${BASE}Murph_A3_slide.pdf`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-[#f2f3ff] hover:bg-[#e2e7ff] text-[#0037b0] border border-[#d5e3fc] rounded-md text-[12px] font-medium transition-colors shadow-xs cursor-pointer ml-1"
            >
              <Presentation className="w-3.5 h-3.5" />
              <span>Slides</span>
              <ExternalLink className="w-3 h-3 opacity-80" />
            </a>
            <a
              href="https://youtu.be/nVeZtc6xXV4"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-[#ff0000]/10 hover:bg-[#ff0000]/20 text-[#cc0000] border border-[#ff0000]/20 rounded-md text-[12px] font-medium transition-colors shadow-xs cursor-pointer ml-1"
            >
              <Video className="w-3.5 h-3.5" />
              <span>Video</span>
              <ExternalLink className="w-3 h-3 opacity-80" />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-[1140px] mx-auto px-4 lg:px-8 pt-8 space-y-6">

        {/* =========================================================================
            1. ASSIGNMENT TITLE & OVERVIEW
           ========================================================================= */}
        <div className="bg-white p-6 sm:p-8 rounded-xl border border-[#eaedff] shadow-xs space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 bg-[#d5e3fc] text-[#001d31] font-mono text-[11px] font-semibold uppercase rounded">
              CO3133 Course Project · Assignment 03
            </span>
            <span className="px-2.5 py-1 bg-[#e2e7ff] text-[#0037b0] font-mono text-[11px] font-medium rounded">
              Multimodal Deep Learning
            </span>
            <span className="px-2.5 py-1 bg-[#f2f3ff] text-[#515f74] font-mono text-[11px] font-medium rounded">
              MM-IMDb (Poster + Plot)
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="font-serif text-[28px] sm:text-[32px] font-medium text-[#131b2e] tracking-tight leading-snug">
              Assignment 3: Multi-Label Movie Genre Prediction from Posters &amp; Plots
            </h1>
            <p className="text-[15px] text-[#0037b0] font-medium">
              Combining Visual Poster Cues and Plot Summaries with Gated Multimodal Fusion on MM-IMDb
            </p>
          </div>

          {/* Key Highlights Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="p-3.5 bg-[#faf8ff] rounded-lg border border-[#eaedff]">
              <div className="font-mono text-[11px] text-[#515f74] uppercase">Clean Movie Pairs</div>
              <div className="text-[20px] font-semibold text-[#131b2e] mt-0.5">25,945</div>
              <div className="text-[11px] text-[#515f74]">70% / 15% / 15% Split</div>
            </div>
            <div className="p-3.5 bg-[#faf8ff] rounded-lg border border-[#eaedff]">
              <div className="font-mono text-[11px] text-[#515f74] uppercase">Target Genres</div>
              <div className="text-[20px] font-semibold text-[#131b2e] mt-0.5">23 Labels</div>
              <div className="text-[11px] text-[#515f74]">Avg 2.48 genres / film</div>
            </div>
            <div className="p-3.5 bg-[#faf8ff] rounded-lg border border-[#eaedff]">
              <div className="font-mono text-[11px] text-[#515f74] uppercase">Best Macro-F1</div>
              <div className="text-[20px] font-semibold text-[#0037b0] mt-0.5">0.6043</div>
              <div className="text-[11px] text-[#515f74]">M3 Concat (+2.52% vs Plot)</div>
            </div>
            <div className="p-3.5 bg-[#faf8ff] rounded-lg border border-[#eaedff]">
              <div className="font-mono text-[11px] text-[#515f74] uppercase">Best Micro-F1 &amp; EM</div>
              <div className="text-[20px] font-semibold text-[#0037b0] mt-0.5">0.6605</div>
              <div className="text-[11px] text-[#515f74]">M4 Gated (18.50% Exact)</div>
            </div>
          </div>

          {/* Group Member(s) & Instructor */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#f2f3ff] text-[13px]">
            <div className="space-y-1">
              <span className="font-mono text-[11px] text-[#515f74] uppercase font-semibold flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-[#0037b0]" />
                <span>Group Member(s)</span>
              </span>
              <div className="font-semibold text-[#131b2e]">{COURSE_INFO.author}</div>
              <div className="font-mono text-[11px] text-[#515f74]">Student ID: {COURSE_INFO.studentId}</div>
              <a
                href={COURSE_INFO.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center text-[11px] text-[#0037b0] hover:underline font-mono"
              >
                <span>GitHub Profile</span>
                <ExternalLink className="w-2.5 h-2.5 ml-0.5" />
              </a>
            </div>

            <div className="space-y-1">
              <span className="font-mono text-[11px] text-[#515f74] uppercase font-semibold flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5 text-[#0037b0]" />
                <span>Instructor</span>
              </span>
              <div className="font-semibold text-[#131b2e]">{COURSE_INFO.instructor}</div>
              <div className="text-[11px] text-[#515f74]">Faculty of Computer Science and Engineering, HCMUT</div>
            </div>
          </div>

          {/* Quick Deliverable Action Links */}
          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <a
              href={`${BASE}Murph_A3_Report.pdf`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-2 px-3.5 py-2 bg-[#0037b0] hover:bg-[#00257a] text-white rounded-lg text-[13px] font-medium transition-colors shadow-xs"
            >
              <FileText className="w-4 h-4" />
              <span>View Report (PDF)</span>
              <ExternalLink className="w-3 h-3 ml-1 opacity-70" />
            </a>

            <a
              href={`${BASE}Murph_A3_Report.pdf`}
              download="Murph_A3_Report.pdf"
              className="inline-flex items-center space-x-2 px-3.5 py-2 bg-[#f2f3ff] hover:bg-[#e6e8ff] text-[#131b2e] rounded-lg text-[13px] font-medium transition-colors border border-[#eaedff]"
            >
              <Download className="w-4 h-4 text-[#0037b0]" />
              <span>Download Report</span>
            </a>

            <a
              href={`${BASE}Murph_A3_slide.pdf`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-2 px-3.5 py-2 bg-[#f2f3ff] hover:bg-[#e6e8ff] text-[#0037b0] rounded-lg text-[13px] font-medium transition-colors border border-[#eaedff]"
            >
              <Presentation className="w-4 h-4" />
              <span>View Slides (PDF)</span>
              <ExternalLink className="w-3 h-3 ml-1 opacity-70" />
            </a>

            <a
              href={`${COURSE_INFO.repoUrl}/tree/main/assignment3`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-2 px-3.5 py-2 bg-[#f2f3ff] hover:bg-[#e6e8ff] text-[#0037b0] rounded-lg text-[13px] font-medium transition-colors border border-[#eaedff]"
            >
              <Github className="w-4 h-4" />
              <span>Assignment 3 Code &amp; Artifacts</span>
              <ExternalLink className="w-3 h-3 ml-1 opacity-70" />
            </a>

            <a
              href="https://youtu.be/nVeZtc6xXV4"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-2 px-3.5 py-2 bg-[#ff0000]/10 hover:bg-[#ff0000]/20 text-[#cc0000] rounded-lg text-[13px] font-medium transition-colors border border-[#ff0000]/20"
            >
              <Video className="w-4 h-4" />
              <span>Watch Presentation Video</span>
              <ExternalLink className="w-3 h-3 ml-1 opacity-80" />
            </a>

            <a
              href={`${BASE}handbook-ene.pdf`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-2 px-3.5 py-2 bg-[#f2f3ff] hover:bg-[#e6e8ff] text-[#434655] rounded-lg text-[13px] font-medium transition-colors border border-[#eaedff]"
            >
              <FileText className="w-4 h-4" />
              <span>Course Handbook (PDF)</span>
            </a>
          </div>
        </div>

        {/* =========================================================================
            2. PROBLEM STATEMENT
           ========================================================================= */}
        <div className="bg-white p-6 sm:p-8 rounded-xl border border-[#eaedff] shadow-xs space-y-4">
          <div className="flex items-center space-x-3 border-b border-[#f2f3ff] pb-3">
            <BookOpen className="w-5 h-5 text-[#0037b0]" />
            <h2 className="font-serif text-[18px] font-medium text-[#131b2e]">
              1. Problem Statement
            </h2>
          </div>
          <div className="space-y-3 text-[14px] text-[#434655] leading-relaxed">
            <p>
              A single movie rarely belongs to just one category—for example, a film can simultaneously be
              <strong className="text-[#131b2e]"> Horror</strong> and <strong className="text-[#131b2e]">Comedy</strong>, or
              <strong className="text-[#131b2e]"> Action</strong>, <strong className="text-[#131b2e]">Adventure</strong>, and <strong className="text-[#131b2e]">Sci-Fi</strong>.
              On IMDb, each movie provides two natural modalities describing the same work: its <strong className="text-[#131b2e]">Poster image</strong> and its <strong className="text-[#131b2e]">Plot summary</strong>.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
              <div className="p-4 bg-[#faf8ff] rounded-lg border border-[#eaedff]">
                <div className="font-semibold text-[#131b2e] text-[13px] mb-1">Why One Modality Is Not Enough</div>
                <p className="text-[13px] text-[#515f74]">
                  Posters clearly signal visual styles (e.g., <em>Animation</em>, <em>Film-Noir</em>, <em>Horror</em>), but struggle with abstract themes like <em>Biography</em> or <em>History</em>. Conversely, short or vague plot summaries may miss visual cues that the poster makes obvious.
                </p>
              </div>
              <div className="p-4 bg-[#faf8ff] rounded-lg border border-[#eaedff]">
                <div className="font-semibold text-[#131b2e] text-[13px] mb-1">Core Questions We Answer</div>
                <p className="text-[13px] text-[#515f74]">
                  (1) Does combining Poster + Plot outperform both single-modality baselines? (2) Does a learned sample-wise gate help balance visual vs. textual evidence, and when do the two modalities support or conflict with each other?
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            3. DATASET DESCRIPTION & EDA
           ========================================================================= */}
        <div className="bg-white p-6 sm:p-8 rounded-xl border border-[#eaedff] shadow-xs space-y-5">
          <div className="flex items-center space-x-3 border-b border-[#f2f3ff] pb-3">
            <Database className="w-5 h-5 text-[#0037b0]" />
            <h2 className="font-serif text-[18px] font-medium text-[#131b2e]">
              2. Dataset Description &amp; Exploratory Data Analysis (MM-IMDb)
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[13px]">
            <div className="p-3.5 bg-[#faf8ff] rounded-lg border border-[#eaedff]">
              <div className="font-mono text-[11px] text-[#0037b0] font-semibold uppercase">Source &amp; License</div>
              <div className="mt-1 text-[#434655]">
                <strong>MM-IMDb</strong> (<code className="text-[12px]">pranavmr/MM-IMDb</code>, Apache-2.0). Originally introduced with Gated Multimodal Units (Arevalo et al., 2017).
              </div>
            </div>
            <div className="p-3.5 bg-[#faf8ff] rounded-lg border border-[#eaedff]">
              <div className="font-mono text-[11px] text-[#0037b0] font-semibold uppercase">Quality &amp; Deduplication</div>
              <div className="mt-1 text-[#434655]">
                25,959 raw samples &rarr; <strong>14 duplicates removed</strong> &rarr; <strong>25,945 clean pairs</strong>. 0 unreadable images, 0 empty plots.
              </div>
            </div>
            <div className="p-3.5 bg-[#faf8ff] rounded-lg border border-[#eaedff]">
              <div className="font-mono text-[11px] text-[#0037b0] font-semibold uppercase">Split &amp; Text Length</div>
              <div className="mt-1 text-[#434655]">
                Train: <strong>18,156</strong> (70%) · Val: <strong>3,898</strong> (15%) · Test: <strong>3,891</strong> (15%). Mean plot length: 106.3 words (10.28% &gt; 256 tokens).
              </div>
            </div>
          </div>

          <div className="space-y-5">
            {/* 1. Sample Pairs: Poster Grid + Corresponding Plot Summaries */}
            <div className="border border-[#eaedff] rounded-lg overflow-hidden bg-[#faf8ff]">
              <img
                src={`${BASE}assignment3/figures/eda_sample_pairs.png`}
                alt="Sample MM-IMDb Poster and Genre Pairs"
                className="w-full h-auto object-contain"
              />
              <div className="p-4 border-t border-[#eaedff] space-y-3">
                <div className="text-[12px] text-[#515f74]">
                  <strong>Sample Multimodal Pairs (Poster + Plot + Genres):</strong> Each poster above corresponds directly to the plot summary and multi-label genres below.
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[12px]">
                  <div className="p-3 bg-white rounded border border-[#eaedff] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-semibold text-[#0037b0]">Idx 20754</span>
                      <span className="font-mono text-[11px] bg-[#f2f3ff] px-2 py-0.5 rounded text-[#131b2e]">Comedy, Drama</span>
                    </div>
                    <p className="text-[#434655] leading-relaxed">
                      Two teens tell stories about their lives while waiting at a bus stop. Judith and her brother have suffered a nomadic existence with their semi-professional ballroom dancing parents, who are now past their prime. Jimmy tells two tales...
                    </p>
                  </div>
                  <div className="p-3 bg-white rounded border border-[#eaedff] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-semibold text-[#0037b0]">Idx 11908</span>
                      <span className="font-mono text-[11px] bg-[#f2f3ff] px-2 py-0.5 rounded text-[#131b2e]">Action, Adventure, Drama</span>
                    </div>
                    <p className="text-[#434655] leading-relaxed">
                      At the beginning of the 20th century an American woman is abducted in Morocco by Berbers. The attempts to free her range from diplomatic pressure to military intervention...
                    </p>
                  </div>
                  <div className="p-3 bg-white rounded border border-[#eaedff] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-semibold text-[#0037b0]">Idx 3160</span>
                      <span className="font-mono text-[11px] bg-[#f2f3ff] px-2 py-0.5 rounded text-[#131b2e]">Drama, Romance, Western</span>
                    </div>
                    <p className="text-[#434655] leading-relaxed">
                      Based on the real-life efforts of Tom Jeffords, this film dramatizes his efforts to make peace with Apache chief Cochise. After helping a young Indian boy, Cochise sets Jeffords free leading him to think that there may be a way to make peace...
                    </p>
                  </div>
                  <div className="p-3 bg-white rounded border border-[#eaedff] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-semibold text-[#0037b0]">Idx 23379</span>
                      <span className="font-mono text-[11px] bg-[#f2f3ff] px-2 py-0.5 rounded text-[#131b2e]">Comedy, Drama</span>
                    </div>
                    <p className="text-[#434655] leading-relaxed">
                      Instead of adhering to the norms of their South Central neighborhood, a group of skater boys opt to bus into Hollywood and Beverly Hills, where they attract local rich girls - and plenty of trouble with the police, jealous boyfriends, and nervous parents...
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. Genre Distribution Chart (Full Row) */}
            <div className="border border-[#eaedff] rounded-lg overflow-hidden bg-[#faf8ff]">
              <img
                src={`${BASE}assignment3/figures/eda_genre_distribution.png`}
                alt="23 Genre Distribution and Label Cardinality"
                className="w-full h-auto object-contain"
              />
              <div className="p-3 text-[12px] text-[#515f74] border-t border-[#eaedff]">
                <strong>Class Imbalance &amp; Label Cardinality:</strong> <em>Drama</em> and <em>Comedy</em> dominate, while <em>Film-Noir</em> and <em>Short</em> are rare. Most movies carry 1–4 genres (average 2.48).
              </div>
            </div>

            {/* 3. Poster Resolution Chart (Full Row) */}
            <div className="border border-[#eaedff] rounded-lg overflow-hidden bg-[#faf8ff]">
              <img
                src={`${BASE}assignment3/figures/eda_poster_stats.png`}
                alt="Poster Resolution Statistics"
                className="w-full h-auto object-contain"
              />
              <div className="p-3 text-[12px] text-[#515f74] border-t border-[#eaedff]">
                <strong>Poster Geometry:</strong> All posters in this release are standardized at 160&times;256 px (aspect ratio 0.62) before resizing to 224&times;224 for ResNet-18.
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            4. METHODOLOGY (HIGH-LEVEL & ACCESSIBLE)
           ========================================================================= */}
        <div className="bg-white p-6 sm:p-8 rounded-xl border border-[#eaedff] shadow-xs space-y-5">
          <div className="flex items-center space-x-3 border-b border-[#f2f3ff] pb-3">
            <GitBranch className="w-5 h-5 text-[#0037b0]" />
            <h2 className="font-serif text-[18px] font-medium text-[#131b2e]">
              3. Methodology &amp; Fusion Strategies
            </h2>
          </div>

          <p className="text-[14px] text-[#434655] leading-relaxed">
            Both encoders are kept frozen to extract clean, reusable representations once per movie: <strong className="text-[#131b2e]">ResNet-18</strong> encodes each poster into a 512-d visual vector, and <strong className="text-[#131b2e]">DistilBERT</strong> encodes each plot into a 768-d text vector. All five models share the exact same training loop, optimizer (<code className="text-[12px]">AdamW</code>), and <code className="text-[12px]">BCEWithLogitsLoss</code> over 23 independent genre outputs.
          </p>

          {/* Publication-style Architecture & Fusion Pipeline Diagram */}
          <div className="border border-[#eaedff] rounded-lg overflow-hidden bg-white">
            <img
              src={`${BASE}assignment3/figures/methodology_pipeline.png`}
              alt="MM-IMDb Multimodal Architecture and Gated Fusion Pipeline"
              className="w-full h-auto object-contain"
            />
            <div className="p-3 text-[12px] text-[#515f74] bg-[#faf8ff] border-t border-[#eaedff]">
              <strong>End-to-End Multimodal Pipeline:</strong> Frozen <code>ResNet-18</code> (512-d) and <code>DistilBERT</code> (768-d) features are projected into a shared 128-d space, combined via Concatenation (M3) or Learned/Fixed Gating (M4/A1), and trained with <code>BCEWithLogitsLoss</code> over 23 genres.
            </div>
          </div>

          {/* 5 Models Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-[13px]">
            <div className="p-3.5 bg-[#faf8ff] rounded-lg border border-[#eaedff]">
              <div className="font-mono text-[11px] font-semibold text-[#0037b0]">M1 · Unimodal A</div>
              <div className="font-semibold text-[#131b2e] mt-0.5">Poster-only</div>
              <p className="text-[12px] text-[#515f74] mt-1">Uses only visual poster features to predict 23 genres.</p>
            </div>
            <div className="p-3.5 bg-[#faf8ff] rounded-lg border border-[#eaedff]">
              <div className="font-mono text-[11px] font-semibold text-[#0037b0]">M2 · Unimodal B</div>
              <div className="font-semibold text-[#131b2e] mt-0.5">Plot-only</div>
              <p className="text-[12px] text-[#515f74] mt-1">Uses only plot summary text to predict 23 genres.</p>
            </div>
            <div className="p-3.5 bg-[#faf8ff] rounded-lg border border-[#eaedff]">
              <div className="font-mono text-[11px] font-semibold text-[#0037b0]">M3 · Simple Fusion</div>
              <div className="font-semibold text-[#131b2e] mt-0.5">Concatenation</div>
              <p className="text-[12px] text-[#515f74] mt-1">Joins 128-d poster &amp; 128-d plot vectors directly (256-d).</p>
            </div>
            <div className="p-3.5 bg-[#e2e7ff]/40 rounded-lg border border-[#0037b0]/30">
              <div className="font-mono text-[11px] font-semibold text-[#0037b0]">M4 · Improved</div>
              <div className="font-semibold text-[#131b2e] mt-0.5">Learned Gated Fusion</div>
              <p className="text-[12px] text-[#515f74] mt-1">Learns a per-movie gate <InlineMath math="g \in (0,1)" /> to weight poster vs. plot.</p>
            </div>
            <div className="p-3.5 bg-[#faf8ff] rounded-lg border border-[#eaedff]">
              <div className="font-mono text-[11px] font-semibold text-[#515f74]">A1 · Ablation</div>
              <div className="font-semibold text-[#131b2e] mt-0.5">Fixed 50/50 Gate</div>
              <p className="text-[12px] text-[#515f74] mt-1">Same as M4, but forces equal weight (<InlineMath math="g = 0.5" />) for all movies.</p>
            </div>
          </div>

          {/* Publication-grade KaTeX Fusion Formulas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            <div className="p-4 bg-[#faf8ff] rounded-lg border border-[#eaedff] space-y-2">
              <div className="font-mono text-[11px] font-semibold text-[#0037b0] uppercase">
                M3 · Simple Concatenation Fusion
              </div>
              <div className="p-2.5 bg-white rounded border border-[#eaedff]">
                <MathBlock math="\mathbf{z}_{\text{fused}} = \big[\,\mathbf{z}_{\text{img}} \,;\, \mathbf{z}_{\text{txt}}\,\big] \in \mathbb{R}^{256}" />
              </div>
              <p className="text-[12px] text-[#515f74] leading-relaxed">
                Preserves all 128 poster and 128 plot features side by side without re-weighting, letting the downstream MLP decide how to combine them.
              </p>
            </div>

            <div className="p-4 bg-[#e2e7ff]/30 rounded-lg border border-[#0037b0]/30 space-y-2">
              <div className="font-mono text-[11px] font-semibold text-[#0037b0] uppercase">
                M4 · Learned Gated Fusion (vs. A1 Fixed <InlineMath math="g = 0.5" />)
              </div>
              <div className="p-2.5 bg-white rounded border border-[#eaedff] space-y-1">
                <MathBlock math="g = \sigma\!\Big(W_2\,\text{ReLU}\big(W_1[\mathbf{z}_{\text{img}} \,;\, \mathbf{z}_{\text{txt}}]\big)\Big) \in (0, 1)" />
                <MathBlock math="\mathbf{z}_{\text{fused}} = g\,\mathbf{z}_{\text{img}} + (1 - g)\,\mathbf{z}_{\text{txt}} \in \mathbb{R}^{128}" />
              </div>
              <p className="text-[12px] text-[#515f74] leading-relaxed">
                Learns a sample-specific weight <InlineMath math="g" /> per movie to dynamically emphasize the poster or the plot; A1 fixes <InlineMath math="g = 0.5" /> to test if adaptive gating helps.
              </p>
            </div>
          </div>
        </div>

        {/* =========================================================================
            5. EXPERIMENTAL SETUP & QUANTITATIVE RESULTS
           ========================================================================= */}
        <div className="bg-white p-6 sm:p-8 rounded-xl border border-[#eaedff] shadow-xs space-y-5">
          <div className="flex items-center space-x-3 border-b border-[#f2f3ff] pb-3">
            <BarChart3 className="w-5 h-5 text-[#0037b0]" />
            <h2 className="font-serif text-[18px] font-medium text-[#131b2e]">
              4. Quantitative Results &amp; Ablation Study
            </h2>
          </div>

          <p className="text-[13px] text-[#515f74]">
            Because each film has multiple genres (up to 10), <strong className="text-[#131b2e]">Macro-F1</strong> (average across all 23 genres) and <strong className="text-[#131b2e]">Micro-F1</strong> (overall label accuracy) are the primary metrics, alongside <strong className="text-[#131b2e]">Exact-Match Accuracy</strong> (all 23 labels matched simultaneously). Prediction thresholds were tuned strictly on the Validation set.
          </p>

          {/* Benchmark Table */}
          <div className="overflow-x-auto border border-[#eaedff] rounded-lg">
            <table className="w-full text-left text-[13px]">
              <thead className="bg-[#f2f3ff] text-[#131b2e] font-mono text-[11px] uppercase">
                <tr>
                  <th className="py-2.5 px-3">Model</th>
                  <th className="py-2.5 px-3">Val Th</th>
                  <th className="py-2.5 px-3">Macro-F1</th>
                  <th className="py-2.5 px-3">Micro-F1</th>
                  <th className="py-2.5 px-3">Exact-Match</th>
                  <th className="py-2.5 px-3">Head Params</th>
                  <th className="py-2.5 px-3">Train Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eaedff]">
                {BENCHMARK_ROWS.map((row) => (
                  <tr key={row.id} className={row.id === 'M3' || row.id === 'M4' ? 'bg-[#faf8ff] font-medium' : ''}>
                    <td className="py-2.5 px-3 text-[#131b2e]">{row.name}</td>
                    <td className="py-2.5 px-3 font-mono text-[#515f74]">{row.th}</td>
                    <td className="py-2.5 px-3 font-mono text-[#0037b0] font-semibold">{row.macro}</td>
                    <td className="py-2.5 px-3 font-mono">{row.micro}</td>
                    <td className="py-2.5 px-3 font-mono">{row.exact}</td>
                    <td className="py-2.5 px-3 font-mono text-[#515f74]">{row.params}</td>
                    <td className="py-2.5 px-3 font-mono text-[#515f74]">{row.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="border border-[#eaedff] rounded-lg overflow-hidden bg-[#faf8ff]">
            <img
              src={`${BASE}assignment3/figures/benchmark_comparison.png`}
              alt="Benchmark Comparison and Per-Genre F1"
              className="w-full h-auto object-contain"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[13px]">
            <div className="p-4 bg-[#faf8ff] rounded-lg border border-[#eaedff] flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#0037b0] shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#131b2e]">Multimodal Beats Unimodal:</strong> All three fusion models (M3: 0.6043, A1: 0.5991, M4: 0.5931) outperform both Poster-only (0.3033) and Plot-only (0.5791) on Macro-F1.
              </div>
            </div>
            <div className="p-4 bg-[#faf8ff] rounded-lg border border-[#eaedff] flex items-start gap-2.5">
              <Scale className="w-4 h-4 text-[#0037b0] shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#131b2e]">Ablation Insight (M4 vs. A1 vs. M3):</strong> M3 achieves the highest Macro-F1 (better rare-class recall), whereas <strong>M4 Gated Fusion</strong> achieves the highest Micro-F1 (0.6605) and Exact-Match (0.1850) by filtering out noisy extra predictions.
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            6. SUPPORT VS CONFLICT ANALYSIS
           ========================================================================= */}
        <div className="bg-white p-6 sm:p-8 rounded-xl border border-[#eaedff] shadow-xs space-y-5">
          <div className="flex items-center space-x-3 border-b border-[#f2f3ff] pb-3">
            <Sparkles className="w-5 h-5 text-[#0037b0]" />
            <h2 className="font-serif text-[18px] font-medium text-[#131b2e]">
              5. When Modalities Support vs. Conflict
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[13px]">
            <div className="p-3.5 bg-[#faf8ff] rounded-lg border border-[#eaedff]">
              <div className="font-mono text-[11px] text-[#0037b0] font-semibold uppercase">Support Cases (Synergy)</div>
              <div className="text-[20px] font-semibold text-[#131b2e] mt-0.5">141 films (3.62%)</div>
              <p className="text-[12px] text-[#515f74] mt-1">A true genre missed by both M1 &amp; M2 is recovered by M4 (e.g., <em>Animation</em> +16.2% F1, <em>Film-Noir</em> +13.0% F1).</p>
            </div>
            <div className="p-3.5 bg-[#faf8ff] rounded-lg border border-[#eaedff]">
              <div className="font-mono text-[11px] text-[#515f74] font-semibold uppercase">Same-Genre Conflict</div>
              <div className="text-[20px] font-semibold text-[#131b2e] mt-0.5">647 FP (16.63%)</div>
              <p className="text-[12px] text-[#515f74] mt-1">On the same genre <em>c</em>, Plot-only is right (0) while Poster-only is wrong (1), and M4 follows M1 into a false positive.</p>
            </div>
            <div className="p-3.5 bg-[#faf8ff] rounded-lg border border-[#eaedff]">
              <div className="font-mono text-[11px] text-[#515f74] font-semibold uppercase">Strict Plot-Exact Degraded</div>
              <div className="text-[20px] font-semibold text-[#131b2e] mt-0.5">255 films (6.55%)</div>
              <p className="text-[12px] text-[#515f74] mt-1">Plot-only predicts all 23 labels 100% accurately, but M4 adds an extra genre predicted by the poster.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-[#eaedff] rounded-lg overflow-hidden bg-[#faf8ff]">
              <img
                src={`${BASE}assignment3/figures/support_cases.png`}
                alt="Support Cases"
                className="w-full h-auto object-contain"
              />
              <div className="p-3 text-[12px] text-[#434655] border-t border-[#eaedff]">
                <strong>Support Example (Idx 594):</strong> True: <em>Crime, Drama</em>. Poster-only misses <em>Crime</em>, Plot-only misses <em>Crime</em>, but M4 (<em>g = 0.451</em>) recovers <em>Crime</em>.
              </div>
            </div>
            <div className="border border-[#eaedff] rounded-lg overflow-hidden bg-[#faf8ff]">
              <img
                src={`${BASE}assignment3/figures/conflict_cases.png`}
                alt="Conflict Cases"
                className="w-full h-auto object-contain"
              />
              <div className="p-3 text-[12px] text-[#434655] border-t border-[#eaedff]">
                <strong>Conflict Example (Idx 7 &amp; 24):</strong> Plot-only predicts the exact ground-truth genres, while M4 adds an extra genre (<em>Adventure</em> / <em>Thriller</em>) also predicted by the poster.
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            7. ERROR ANALYSIS & COMPUTE COST
           ========================================================================= */}
        <div className="bg-white p-6 sm:p-8 rounded-xl border border-[#eaedff] shadow-xs space-y-5">
          <div className="flex items-center space-x-3 border-b border-[#f2f3ff] pb-3">
            <AlertCircle className="w-5 h-5 text-[#0037b0]" />
            <h2 className="font-serif text-[18px] font-medium text-[#131b2e]">
              6. Error Analysis &amp; Compute Cost
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
            <div className="space-y-3">
              <div className="text-[13px] font-semibold text-[#131b2e]">False Positive vs. False Negative Trade-off (N = 3,891)</div>
              <div className="overflow-x-auto border border-[#eaedff] rounded-lg">
                <table className="w-full text-left text-[12px]">
                  <thead className="bg-[#f2f3ff] font-mono text-[11px]">
                    <tr>
                      <th className="py-2 px-2.5">Model</th>
                      <th className="py-2 px-2.5">TP</th>
                      <th className="py-2 px-2.5">FP (Extra)</th>
                      <th className="py-2 px-2.5">FN (Missed)</th>
                      <th className="py-2 px-2.5">Avg Pred</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#eaedff]">
                    {FP_FN_ROWS.map((r) => (
                      <tr key={r.model} className={r.model.includes('M4') ? 'bg-[#faf8ff] font-medium' : ''}>
                        <td className="py-2 px-2.5">{r.model}</td>
                        <td className="py-2 px-2.5 font-mono">{r.tp}</td>
                        <td className="py-2 px-2.5 font-mono text-[#515f74]">{r.fp}</td>
                        <td className="py-2 px-2.5 font-mono text-[#515f74]">{r.fn}</td>
                        <td className="py-2 px-2.5 font-mono text-[#0037b0]">{r.avgPred}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[12px] text-[#515f74]">
                True average is <strong>2.49 genres/film</strong>. M4 predicts <strong>2.69</strong> on average with the fewest False Positives (3,826), whereas Poster-only over-predicts (4.99 genres/film).
              </p>
            </div>

            <div className="border border-[#eaedff] rounded-lg overflow-hidden bg-[#faf8ff]">
              <img
                src={`${BASE}assignment3/figures/error_analysis_fp_fn.png`}
                alt="Error Analysis TP FP FN"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>

          {/* Compute Cost & Latency */}
          <div className="pt-3 border-t border-[#f2f3ff] space-y-3">
            <div className="flex items-center gap-2 text-[14px] font-semibold text-[#131b2e]">
              <Cpu className="w-4 h-4 text-[#0037b0]" />
              <span>Hardware &amp; Inference Latency (NVIDIA L4 GPU)</span>
            </div>
            <p className="text-[13px] text-[#515f74]">
              One-time offline feature extraction took <strong>192.0 s total</strong> (Train: 134.7s, Val: 28.5s, Test: 28.8s). Training each fusion head took <strong>12.65–19.61 s</strong>.
            </p>
            <div className="overflow-x-auto border border-[#eaedff] rounded-lg">
              <table className="w-full text-left text-[12px]">
                <thead className="bg-[#f2f3ff] font-mono text-[11px]">
                  <tr>
                    <th className="py-2 px-3">Model</th>
                    <th className="py-2 px-3">Head Latency (Cached Embeddings)</th>
                    <th className="py-2 px-3">Full Pipeline E2E Latency (Raw Image + Plot)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#eaedff]">
                  {LATENCY_ROWS.map((r) => (
                    <tr key={r.id}>
                      <td className="py-2 px-3 font-medium">{r.id} · {r.name}</td>
                      <td className="py-2 px-3 font-mono text-[#515f74]">{r.headMs} / sample</td>
                      <td className="py-2 px-3 font-mono text-[#0037b0]">{r.e2eMs} / sample</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* =========================================================================
            8. LIMITATIONS & CONCLUSION
           ========================================================================= */}
        <div className="bg-white p-6 sm:p-8 rounded-xl border border-[#eaedff] shadow-xs space-y-4">
          <div className="flex items-center space-x-3 border-b border-[#f2f3ff] pb-3">
            <HelpCircle className="w-5 h-5 text-[#0037b0]" />
            <h2 className="font-serif text-[18px] font-medium text-[#131b2e]">
              7. Limitations &amp; Conclusion
            </h2>
          </div>
          <ul className="list-disc pl-5 space-y-2 text-[13px] text-[#434655] leading-relaxed">
            <li>
              <strong>Frozen Backbones &amp; Low Poster Resolution:</strong> Posters are fixed at 160&times;256 px and ResNet-18 / DistilBERT weights were not fine-tuned, limiting fine-grained visual recognition on abstract genres (<em>Biography</em>, <em>Sport</em>).
            </li>
            <li>
              <strong>Duplicate Audit Note:</strong> Deduplication removed 14 duplicate plot records (0 shared plot hashes across splits). 33 collection/series poster hashes (89 films, 0.34%) still appear across splits with distinct plots.
            </li>
            <li>
              <strong>Conclusion:</strong> Multimodal fusion reliably improves 23-genre prediction over both unimodal baselines. Simple Concat (M3) maximizes Macro-F1 (0.6043), while Learned Gated Fusion (M4) delivers the best Micro-F1 (0.6605) and Exact-Match Accuracy (0.1850) by suppressing false-positive genres.
            </li>
          </ul>
        </div>

        {/* =========================================================================
            9. SOURCE CODE, CHECKPOINTS & REPRODUCTION
           ========================================================================= */}
        <div className="bg-white p-6 sm:p-8 rounded-xl border border-[#eaedff] shadow-xs space-y-4">
          <div className="flex items-center space-x-3 border-b border-[#f2f3ff] pb-3">
            <Terminal className="w-5 h-5 text-[#0037b0]" />
            <h2 className="font-serif text-[18px] font-medium text-[#131b2e]">
              8. Source Code, Checkpoints &amp; Reproduction
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px]">
            <a
              href={`${COURSE_INFO.repoUrl}/blob/main/assignment3/notebooks/MM_IMDb_Multimodal_Assignment3.ipynb`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between p-4 bg-[#faf8ff] hover:bg-[#f2f3ff] rounded-lg border border-[#eaedff] transition-colors"
            >
              <div>
                <div className="font-semibold text-[#131b2e]">Training &amp; Evaluation Notebook</div>
                <div className="font-mono text-[11px] text-[#515f74] mt-0.5">assignment3/notebooks/MM_IMDb_Multimodal_Assignment3.ipynb</div>
              </div>
              <ExternalLink className="w-4 h-4 text-[#0037b0] shrink-0" />
            </a>
            <a
              href={`${COURSE_INFO.repoUrl}/tree/main/assignment3/checkpoints`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between p-4 bg-[#faf8ff] hover:bg-[#f2f3ff] rounded-lg border border-[#eaedff] transition-colors"
            >
              <div>
                <div className="font-semibold text-[#131b2e]">Best Model Checkpoints (.pt)</div>
                <div className="font-mono text-[11px] text-[#515f74] mt-0.5">M1, M2, M3, M4, A1 (301 KB – 795 KB)</div>
              </div>
              <ExternalLink className="w-4 h-4 text-[#0037b0] shrink-0" />
            </a>
          </div>
        </div>

        {/* =========================================================================
            10. TECHNICAL REPORT
           ========================================================================= */}
        <div className="bg-white p-6 sm:p-8 rounded-xl border border-[#eaedff] shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f2f3ff] pb-3">
            <div className="flex items-center space-x-3">
              <FileText className="w-5 h-5 text-[#0037b0]" />
              <h2 className="font-serif text-[18px] font-medium text-[#131b2e]">
                Technical Report
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#dcfce7] text-[#166534] border border-[#bbf7d0]">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Final Report Available
            </span>
          </div>

          <div className="p-5 bg-[#fbfcfe] rounded-xl border border-[#eaedff] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-[15px] font-semibold text-[#131b2e] leading-snug">
                Multi-Label Movie Genre Prediction from Posters &amp; Plots via Gated Multimodal Fusion
              </h3>
              <p className="text-[12px] text-[#515f74]">
                Document: <code className="font-mono text-[11px] bg-[#f2f3ff] px-1.5 py-0.5 rounded text-[#0037b0] font-semibold">Murph_A3_Report.pdf</code> · Author: {COURSE_INFO.author} ({COURSE_INFO.studentId}) · Advisor: {COURSE_INFO.instructor}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <a
                href={`${BASE}Murph_A3_Report.pdf`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-1.5 px-3.5 py-2 bg-[#0037b0] hover:bg-[#00257a] text-white rounded-lg text-[12px] font-medium transition-colors shadow-xs"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>View Full Report (PDF)</span>
                <ExternalLink className="w-3 h-3 opacity-80" />
              </a>
              <a
                href={`${BASE}Murph_A3_Report.pdf`}
                download="Murph_A3_Report.pdf"
                className="inline-flex items-center space-x-1.5 px-3 py-2 bg-[#f2f3ff] hover:bg-[#e6e8ff] text-[#131b2e] rounded-lg text-[12px] font-medium transition-colors border border-[#eaedff]"
              >
                <Download className="w-3.5 h-3.5 text-[#0037b0]" />
                <span>Download PDF</span>
              </a>
              <a
                href={`${COURSE_INFO.repoUrl}/blob/main/assignment3/Murph_A3_Report.pdf`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-1.5 px-3 py-2 bg-[#f2f3ff] hover:bg-[#e6e8ff] text-[#0037b0] rounded-lg text-[12px] font-medium transition-colors border border-[#eaedff]"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub PDF</span>
                <ExternalLink className="w-3 h-3 opacity-70" />
              </a>
            </div>
          </div>
        </div>

        {/* =========================================================================
            11. PRESENTATION SLIDES & YOUTUBE VIDEO (SEPARATE SECTIONS)
           ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl border border-[#eaedff] shadow-xs space-y-3">
            <div className="flex items-center justify-between border-b border-[#f2f3ff] pb-2.5">
              <div className="flex items-center space-x-2">
                <Presentation className="w-4 h-4 text-[#0037b0]" />
                <h2 className="font-serif text-[16px] font-medium text-[#131b2e]">Presentation Slides</h2>
              </div>
              <span className="px-2 py-0.5 bg-[#dcfce7] text-[#166534] font-mono text-[10px] font-semibold uppercase rounded">
                Final Deck
              </span>
            </div>
            <div className="space-y-1 text-[13px] text-[#515f74]">
              <p className="font-medium text-[#131b2e]">
                CO3133-Semester-261 – Group [2352821] – Assignment [3]
              </p>
              <p className="text-[12px]">
                Document: <code className="font-mono text-[11px] bg-[#f2f3ff] px-1.5 py-0.5 rounded text-[#0037b0] font-semibold">Murph_A3_slide.pdf</code>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href={`${BASE}Murph_A3_slide.pdf`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-1.5 px-3.5 py-2 bg-[#0037b0] hover:bg-[#00257a] text-white rounded-lg text-[12px] font-medium transition-colors shadow-xs"
              >
                <Presentation className="w-3.5 h-3.5" />
                <span>View Slides (PDF)</span>
                <ExternalLink className="w-3 h-3 opacity-80" />
              </a>
              <a
                href={`${BASE}Murph_A3_slide.pdf`}
                download="Murph_A3_slide.pdf"
                className="inline-flex items-center space-x-1.5 px-3 py-2 bg-[#f2f3ff] hover:bg-[#e6e8ff] text-[#131b2e] rounded-lg text-[12px] font-medium transition-colors border border-[#eaedff]"
              >
                <Download className="w-3.5 h-3.5 text-[#0037b0]" />
                <span>Download Slides</span>
              </a>
              <a
                href={`${COURSE_INFO.repoUrl}/blob/main/assignment3/Murph_A3_slide.pdf`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-1.5 px-3 py-2 bg-[#f2f3ff] hover:bg-[#e6e8ff] text-[#0037b0] rounded-lg text-[12px] font-medium transition-colors border border-[#eaedff]"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub PDF</span>
                <ExternalLink className="w-3 h-3 opacity-70" />
              </a>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-[#eaedff] shadow-xs space-y-3">
            <div className="flex items-center justify-between border-b border-[#f2f3ff] pb-2.5">
              <div className="flex items-center space-x-2">
                <Video className="w-4 h-4 text-[#ff0000]" />
                <h2 className="font-serif text-[16px] font-medium text-[#131b2e]">YouTube Presentation Video</h2>
              </div>
              <span className="px-2 py-0.5 bg-[#ff0000]/10 text-[#cc0000] font-mono text-[10px] font-semibold uppercase rounded">
                YouTube HD
              </span>
            </div>
            <div className="space-y-1 text-[13px] text-[#515f74]">
              <p className="font-medium text-[#131b2e]">
                CO3133-Semester-261 – Group 2352821 – Assignment 3
              </p>
              <div className="font-mono text-[11px] text-[#0037b0]">
                URL:{' '}
                <a
                  href="https://youtu.be/nVeZtc6xXV4"
                  target="_blank"
                  rel="noreferrer"
                  className="underline font-semibold"
                >
                  https://youtu.be/nVeZtc6xXV4
                </a>
              </div>
            </div>
            <div className="pt-1">
              <a
                href="https://youtu.be/nVeZtc6xXV4"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-2 px-4 py-2 bg-[#ff0000] hover:bg-[#cc0000] text-white rounded-lg text-[12px] font-semibold transition-colors shadow-xs"
              >
                <Video className="w-3.5 h-3.5" />
                <span>Watch on YouTube</span>
                <ExternalLink className="w-3 h-3 opacity-90" />
              </a>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 sm:p-8 rounded-xl border border-[#eaedff] shadow-xs space-y-3">
          <div className="flex items-center space-x-3 border-b border-[#f2f3ff] pb-3">
            <ShieldCheck className="w-5 h-5 text-[#0037b0]" />
            <h2 className="font-serif text-[18px] font-medium text-[#131b2e]">
              Assignment-Specific AI Usage Disclosure
            </h2>
          </div>
          <div className="p-4 bg-[#faf8ff] rounded-lg border border-[#eaedff] text-[13px] text-[#434655] space-y-1.5 leading-relaxed">
            <div><strong className="text-[#131b2e]">Tool:</strong> Antigravity AI Assistant / ChatGPT</div>
            <div><strong className="text-[#131b2e]">Used by:</strong> {COURSE_INFO.author} (Student ID: {COURSE_INFO.studentId})</div>
            <div><strong className="text-[#131b2e]">Task:</strong> Structuring the PyTorch multi-label notebook, evaluation scripts, and Assignment 3 webpage layout</div>
            <div><strong className="text-[#131b2e]">Prompt summary:</strong> Requested MM-IMDb multi-label pipeline setup, validation threshold tuning, label-aligned conflict/error analysis scripts, and clean web summary layout</div>
            <div><strong className="text-[#131b2e]">AI contribution:</strong> Drafted notebook boilerplate, evaluation/plotting helpers, and React UI components</div>
            <div><strong className="text-[#131b2e]">Student verification:</strong> Executed all training runs on NVIDIA L4, verified checkpoints, metrics, and qualitative cases directly against CSV outputs and PyTorch behavior</div>
            <div><strong className="text-[#131b2e]">Affected files/sections:</strong> <code className="font-mono text-[11px]">assignment3/notebooks/MM_IMDb_Multimodal_Assignment3.ipynb</code>; <code className="font-mono text-[11px]">src/views/assignments/Assignment3View.tsx</code></div>
            <div><strong className="text-[#131b2e]">Responsible member:</strong> {COURSE_INFO.author}</div>
          </div>
        </div>

      </div>
    </div>
  );
}
