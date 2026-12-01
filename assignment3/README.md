# Assignment 3: Multimodal Deep Learning

<div align="center">

![Course](https://img.shields.io/badge/Course-CO3133%20Deep%20Learning-blue?style=for-the-badge)
![Assignment](https://img.shields.io/badge/Assignment-03%20Multimodal-003366?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Completed-success?style=for-the-badge)
![Weight](https://img.shields.io/badge/Weight-30%25%20Course%20Grade-informational?style=for-the-badge)

**Multi-Label Movie Genre Classification from Posters & Plot Summaries using Gated Multimodal Fusion (MM-IMDb)**  
*Faculty of Computer Science and Engineering — Ho Chi Minh City University of Technology (HCMUT)*

[Live Web Showcase](https://nguyendangcole.github.io/deeplearning-assignment/#/assignment-3) • [Technical Report](Murph_A3_Report.pdf) • [Presentation Slides](Murph_A3_slide.pdf) • [YouTube Video](https://youtu.be/nVeZtc6xXV4) • [Notebook](notebooks/MM_IMDb_Multimodal_Assignment3.ipynb)

</div>

---

## 📌 1. Assignment Overview

| Field | Details |
| :--- | :--- |
| **Student** | **Đặng Duy Nguyên** (Student ID: `2352821`) |
| **Advisor** | **Dr. Lê Thành Sách** |
| **Course** | Deep Learning and Its Applications (`CO3133`) — Semester 261 |
| **Task** | Multi-Label Image–Text Classification (23 Movie Genres) |
| **Dataset** | **MM-IMDb** (`pranavmr/MM-IMDb`, Apache-2.0) — 25,945 clean Poster + Plot pairs |
| **Hardware** | NVIDIA L4 GPU (Google Colab) |
| **Contribution** | **30%** of total course project grade |
| **Deliverables** | [Report (`Murph_A3_Report.pdf`)](Murph_A3_Report.pdf) · [Slides (`Murph_A3_slide.pdf`)](Murph_A3_slide.pdf) · [YouTube Video](https://youtu.be/nVeZtc6xXV4) |

---

## 🎯 2. Models & Experimental Results (Test Set, N = 3,891)

Both encoders are frozen (`ResNet-18` 512-d for posters; `DistilBERT` 768-d for plots), and all five heads are trained under an identical protocol (`AdamW`, `BCEWithLogitsLoss`, early stopping on Validation Macro-F1, and validation-tuned thresholds):

| Model ID | Architecture | Val Th | Macro-F1 (Primary) | Micro-F1 | Exact-Match Acc | Head Params | Train Time |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **M1** | Poster-only (`ResNet-18` + MLP) | 0.15 | 0.3033 | 0.4438 | 0.0157 | 75,671 | 16.66 s |
| **M2** | Plot-only (`DistilBERT` + MLP) | 0.30 | 0.5791 | 0.6577 | 0.1673 | 108,439 | 12.65 s |
| **M3** | Simple Concat Fusion | 0.25 | **0.6043** | 0.6547 | 0.1449 | 200,727 | 17.75 s |
| **M4** | Learned Gated Fusion | 0.35 | 0.5931 | **0.6605** | **0.1850** | 182,744 | 19.61 s |
| **A1** | Fixed 50/50 Gate (Ablation) | 0.30 | 0.5991 | 0.6593 | 0.1629 | 174,487 | 17.26 s |

### Key Findings
* **Multimodal Beats Unimodal:** All three fusion configurations (**M3**, **M4**, **A1**) outperform both **M1 (Poster-only)** and **M2 (Plot-only)** on Macro-F1.
* **Gated Fusion Controls Over-Prediction:** **M4** achieves the highest **Micro-F1 (`0.6605`)** and **Exact-Match Accuracy (`0.1850`)**, predicting `2.69` genres/movie on average (closest to the true `2.49`) with the lowest False Positives (`3,826` vs. `5,184` in Concat).
* **Support vs. Conflict (Label-Aligned):**
  * **Support (Synergy):** `141` films (`3.62%`) where a true genre missed by both M1 & M2 is recovered by M4 (notably *Animation* +16.18% F1 and *Film-Noir* +12.98% F1).
  * **Same-Genre FP Conflict:** `647` films (`16.63%`) where Plot-only is correct (`0`) while Poster-only is wrong (`1`) and M4 follows M1; `255` films (`6.55%`) where Plot-only is 100% exact across all 23 genres and M4 adds a poster-aligned extra genre.

---

## 📂 3. Directory Structure

```text
assignment3/
├── README.md                                       # Assignment 3 documentation (this file)
├── Murph_A3_Report.pdf                             # Technical report (PDF)
├── Murph_A3_slide.pdf                              # Oral defense presentation slides (PDF)
├── notebooks/
│   └── MM_IMDb_Multimodal_Assignment3.ipynb        # End-to-end Colab/PyTorch notebook
├── checkpoints/
│   ├── M1_best_checkpoint.pt                       # Best Poster-only head weights
│   ├── M2_best_checkpoint.pt                       # Best Plot-only head weights
│   ├── M3_best_checkpoint.pt                       # Best Simple Concat Fusion weights
│   ├── M4_best_checkpoint.pt                       # Best Learned Gated Fusion weights
│   └── A1_best_checkpoint.pt                       # Best Fixed 50/50 Gate ablation weights
├── figures/
│   ├── eda_sample_pairs.png                        # Representative poster + genre pairs
│   ├── eda_genre_distribution.png                  # 23-genre frequency & label cardinality
│   ├── eda_poster_stats.png                        # Poster resolution & aspect ratio
│   ├── benchmark_comparison.png                    # Model comparison & top-12 per-genre F1
│   ├── support_cases.png                           # Visual synergy examples
│   ├── conflict_cases.png                          # Visual conflict examples
│   └── error_analysis_fp_fn.png                    # TP vs. FP vs. FN error breakdown
└── results/
    ├── benchmark_results.csv                       # Test metrics across M1–M4 & A1
    ├── per_class_f1.csv                            # F1 score for each of the 23 genres
    ├── error_analysis_fp_fn.csv                    # TP / FP / FN & average predicted genres
    ├── error_analysis_by_cardinality.csv           # Performance by true genre count (1 to 4+)
    ├── latency_profiling.csv                       # Cached head vs. full E2E latency
    ├── split_manifest.csv                          # Deduplicated 70/15/15 split manifest
    └── test_predictions.csv                        # Sample-level predictions & M4 gate weights
```

---

## 🚀 4. Quickstart & Reproduction

1. Open [`notebooks/MM_IMDb_Multimodal_Assignment3.ipynb`](notebooks/MM_IMDb_Multimodal_Assignment3.ipynb) in **Google Colab** with a GPU runtime (**T4** or **L4**).
2. Run **Section 1.1** to mount Google Drive and **Section 1.2** to download/cache `pranavmr/MM-IMDb` from HuggingFace.
3. Execute the remaining cells sequentially to reproduce:
   * MD5 deduplication & 70/15/15 splitting (`split_manifest.csv`)
   * Frozen `ResNet-18` + `DistilBERT` feature caching
   * Training & validation threshold tuning for `M1`–`M4` and `A1`
   * Support/Conflict inspection, Error Analysis, and E2E latency profiling.

---

## 🔗 References & Navigation

* 🌐 **Interactive Web Portfolio:** [https://nguyendangcole.github.io/deeplearning-assignment/#/assignment-3](https://nguyendangcole.github.io/deeplearning-assignment/#/assignment-3)
* 📄 **Technical Report:** [`Murph_A3_Report.pdf`](Murph_A3_Report.pdf)
* 📊 **Presentation Slides:** [`Murph_A3_slide.pdf`](Murph_A3_slide.pdf)
* 🎥 **Oral Defense Video (YouTube):** [https://youtu.be/nVeZtc6xXV4](https://youtu.be/nVeZtc6xXV4)
* 📖 **Course Handbook:** [handbook-ene.pdf](../handbook-ene.pdf)
* 🏠 **Root Repository:** [deeplearning-assignment](https://github.com/nguyendangcole/deeplearning-assignment)
