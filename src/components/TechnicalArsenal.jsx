import { Cpu, Code2, Globe, Smartphone, Wrench } from "lucide-react";
import { useState } from "react";
import { SKILL_CATEGORIES } from "../data/portfolioData";

const CATEGORY_ICONS = {
  programming: Code2,
  web: Globe,
  mobile: Smartphone,
  "ai-data": Cpu,
  tools: Wrench,
};

export default function TechnicalArsenal() {
  const [activeTab, setActiveTab] = useState("all");

  const visibleCategories =
    activeTab === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === activeTab);

  return (
    <section className="section" id="arsenal">
      <div className="container">
        <div className="section-header-row">
          <div className="section-header">
            <span className="section-index">02 / TECHNICAL ARSENAL</span>
            <h2>Tools, languages &amp; systems I build with.</h2>
          </div>

          <div className="filter-tabs" role="tablist" aria-label="Skill categories">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "all"}
              className={`filter-tab ${activeTab === "all" ? "is-active" : ""}`}
              onClick={() => setActiveTab("all")}
            >
              All
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeTab === cat.id}
                className={`filter-tab ${activeTab === cat.id ? "is-active" : ""}`}
                onClick={() => setActiveTab(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="arsenal-grid">
          {visibleCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            return (
              <article className="arsenal-card" key={category.id}>
                <div className="arsenal-card-head">
                  <span className="arsenal-icon">
                    <Icon size={17} />
                  </span>
                  <div>
                    <h3>{category.label}</h3>
                    <p>{category.description}</p>
                  </div>
                </div>

                <div className="arsenal-items">
                  {category.items.map((item) => (
                    <div className="arsenal-item" key={item.name}>
                      <span className="arsenal-item-name">{item.name}</span>
                      <span className="arsenal-item-note">{item.note}</span>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
