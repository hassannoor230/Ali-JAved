import { useEffect, useState } from "react";
import api from "../api/client.js";

const fallbackCaseStudies = [
  {
    _id: "1",
    tag: "E-Commerce",
    title: "Fashion Brand — Sales Campaign",
    metrics: [
      { label: "ROAS", value: "14.2x" },
      { label: "Revenue", value: "$318K" },
      { label: "Purchases", value: "2,451" },
    ],
  },
  {
    _id: "2",
    tag: "Lead Generation",
    title: "Real Estate — Lead Generation",
    metrics: [
      { label: "Leads", value: "1,216" },
      { label: "Cost/Lead", value: "$4.35" },
      { label: "Conv. Rate", value: "23%" },
    ],
  },
  {
    _id: "3",
    tag: "Brand Awareness",
    title: "Fitness Brand — Awareness Campaign",
    metrics: [
      { label: "Reach", value: "4.7M" },
      { label: "Engagement", value: "178K" },
      { label: "Recall Lift", value: "35%" },
    ],
  },
];

export default function Portfolio() {
  const [caseStudies, setCaseStudies] = useState(fallbackCaseStudies);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/case-studies")
      .then((res) => {
        if (res.data && res.data.length) setCaseStudies(res.data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="portfolio">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Portfolio</span>
          <h2 className="display">Featured Campaigns</h2>
          <p>A snapshot of recent results across e-commerce, real estate and fitness</p>
        </div>
        {loading ? (
          <div className="loading-row">Loading case studies…</div>
        ) : (
          <div className="case-grid">
            {caseStudies.map((c) => (
              <div className="case-card" key={c._id}>
                <div className="case-media">
                  <span className="case-tag">{c.tag}</span>
                </div>
                <div className="case-body">
                  <h3>{c.title}</h3>
                  <div className="case-metrics">
                    {c.metrics.map((m) => (
                      <div key={m.label}>
                        <span className="m-lbl">{m.label}</span>
                        <span className="m-val">{m.value}</span>
                      </div>
                    ))}
                  </div>
                  <a href="#contact" className="case-link">
                    View Case Study →
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
