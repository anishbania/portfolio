import { ArrowRight, Bot, BrainCircuit, ServerCog, Sparkles } from "lucide-react";

export default function TrajectorySection() {
  return <section className="section shell trajectory-section" id="trajectory" aria-labelledby="trajectory-title">
    <div className="section-heading" data-reveal>
      <div>
        <p className="section-intro"><span>03</span>Engineering trajectory</p>
        <h2 id="trajectory-title">Production discipline,<br /><em>applied to AI.</em></h2>
      </div>
      <p>A deliberate transition built on backend fundamentals—not a reset of them.</p>
    </div>
    <div className="trajectory-grid">
      <article data-reveal><span>01 / Foundation</span><ServerCog aria-hidden="true" /><h3>Backend systems</h3><p>APIs, data performance, asynchronous workflows, testing, security, delivery, and observability.</p></article>
      <div className="trajectory-connector" aria-hidden="true"><i /><Sparkles /></div>
      <article data-reveal><span>02 / Current direction</span><BrainCircuit aria-hidden="true" /><h3>AI application engineering</h3><p>Bringing reliable contracts, evaluation, monitoring, and production thinking to LLM-powered products.</p></article>
      <div className="trajectory-connector" aria-hidden="true"><i /><ArrowRight /></div>
      <article data-reveal><span>03 / Long-term focus</span><Bot aria-hidden="true" /><h3>Dependable intelligence</h3><p>Systems where AI capabilities are useful, measurable, observable, and safe to operate.</p></article>
    </div>
  </section>;
}
