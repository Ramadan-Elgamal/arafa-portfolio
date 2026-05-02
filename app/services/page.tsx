import Link from 'next/link';
import FadeIn from '@/components/FadeIn';

export default function Services() {
  return (
    <main className="w-full max-w-[1440px] mx-auto px-8 py-xl">
      {/* Hero Section */}
      <section className="mb-xl max-w-4xl">
        <FadeIn direction="up">
          <h1 className="font-h1-hero text-h1-hero text-text-primary mb-md">Expertise &amp; Offerings</h1>
        </FadeIn>
        <FadeIn direction="up" delay={0.1}>
          <p className="font-body-lg text-body-lg text-text-secondary max-w-2xl leading-relaxed">
            A rigorous approach to architectural design and execution. We blend structural precision with minimalist aesthetics to deliver spaces that are both functional and enduring.
          </p>
        </FadeIn>
      </section>

      {/* Services Grid */}
      <section className="mb-xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {/* Service 1 */}
          <FadeIn direction="up" delay={0.1}>
            <div className="group relative border border-border-divider p-8 hover:border-text-primary transition-colors duration-300 bg-surface h-full">
              <div className="w-12 h-12 mb-6 flex items-center justify-center bg-surface-container text-text-primary">
                <span className="material-symbols-outlined text-2xl" data-icon="architecture">architecture</span>
              </div>
              <h3 className="font-h3-card text-h3-card text-text-primary mb-4">Concept Design</h3>
              <p className="font-body-default text-body-default text-text-secondary mb-8">
                Translating complex spatial requirements into clear, rational design narratives through rigorous study of form, light, and materiality.
              </p>
              <div className="absolute bottom-8 left-8 right-8 h-1 bg-border-divider overflow-hidden">
                <div className="h-full bg-secondary w-0 group-hover:w-full transition-all duration-500 ease-out"></div>
              </div>
            </div>
          </FadeIn>
          
          {/* Service 2 */}
          <FadeIn direction="up" delay={0.2}>
            <div className="group relative border border-border-divider p-8 hover:border-text-primary transition-colors duration-300 bg-surface h-full">
              <div className="w-12 h-12 mb-6 flex items-center justify-center bg-surface-container text-text-primary">
                <span className="material-symbols-outlined text-2xl" data-icon="construction">construction</span>
              </div>
              <h3 className="font-h3-card text-h3-card text-text-primary mb-4">Project Management</h3>
              <p className="font-body-default text-body-default text-text-secondary mb-8">
                Ensuring design fidelity throughout the construction phase via meticulous coordination, precise scheduling, and stringent quality control.
              </p>
              <div className="absolute bottom-8 left-8 right-8 h-1 bg-border-divider overflow-hidden">
                <div className="h-full bg-secondary w-0 group-hover:w-full transition-all duration-500 ease-out"></div>
              </div>
            </div>
          </FadeIn>
          
          {/* Service 3 */}
          <FadeIn direction="up" delay={0.3}>
            <div className="group relative border border-border-divider p-8 hover:border-text-primary transition-colors duration-300 bg-surface h-full">
              <div className="w-12 h-12 mb-6 flex items-center justify-center bg-surface-container text-text-primary">
                <span className="material-symbols-outlined text-2xl" data-icon="domain">domain</span>
              </div>
              <h3 className="font-h3-card text-h3-card text-text-primary mb-4">BIM Integration</h3>
              <p className="font-body-default text-body-default text-text-secondary mb-8">
                Leveraging advanced data modeling to optimize building performance, streamline documentation, and facilitate clash detection.
              </p>
              <div className="absolute bottom-8 left-8 right-8 h-1 bg-border-divider overflow-hidden">
                <div className="h-full bg-secondary w-0 group-hover:w-full transition-all duration-500 ease-out"></div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="mb-xl">
        <div className="mb-16">
          <FadeIn direction="up">
            <h2 className="font-h2-section text-h2-section text-text-primary mb-4">The Process</h2>
            <div className="w-24 h-[2px] bg-secondary"></div>
          </FadeIn>
        </div>
        <div className="relative">
          {/* Central Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border-divider hidden md:block transform -translate-x-1/2"></div>
          
          {/* Step 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24 relative">
            <div className="md:text-right pr-0 md:pr-16 order-2 md:order-1">
              <FadeIn direction="right" delay={0.1}>
                <span className="font-meta-small text-meta-small text-secondary block mb-2">01 / DISCOVERY</span>
                <h3 className="font-h3-card text-h3-card text-text-primary mb-4">Site &amp; Feasibility</h3>
                <p className="font-body-default text-body-default text-text-secondary">Comprehensive analysis of site conditions, regulatory constraints, and programmatic requirements to establish a solid foundation for the design process.</p>
              </FadeIn>
            </div>
            {/* Node point */}
            <div className="hidden md:flex absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-secondary rounded-none border-4 border-background z-10"></div>
            <div className="order-1 md:order-2 pl-0 md:pl-16">
              <FadeIn direction="left" delay={0.1}>
                <div className="aspect-[4/3] bg-surface-container relative overflow-hidden group">
                  <img alt="Architectural drafting tools on blueprints" className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700" data-alt="close up of architectural blueprints with drafting tools compass and straightedge minimalist lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAoIxgBBoBsrNqRzlDgm0HXZvV1N3TaYyHEpmlvYUtpu61Hup4Er5PwtHAXkzacZyMD4tB6Gycl4sPGH9VhsiMR7nJ02Q77Bj73-eMs2p6ZPjq5cEr2B3Bb2hokS76tRXhfyYfq0Uz-eFQH1n3Feuc1aMDJDBWSZRgfUs4LZFn_R1PR8zB3YV0xGcdQNJrvNVlyx36DnmgoZy7Ikl9-kDpEHonNnHyXXB6oR9IWasynDOxgQYICzhbZJxyf5iHhJr16iT65M9AASWk"/>
                  <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500"></div>
                </div>
              </FadeIn>
            </div>
          </div>
          
          {/* Step 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24 relative">
            <div className="pr-0 md:pr-16">
              <FadeIn direction="right" delay={0.2}>
                <div className="aspect-[4/3] bg-surface-container relative overflow-hidden group">
                  <img alt="Modern construction site concrete" className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700" data-alt="raw concrete walls forming structural grid brutalist architecture minimal sunlight shadow play" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXwrzo9TYkJTVwsKVnujs9uMUJB4RAbrdQxmHATlJLz-sBlHdzteaFpjzk7Ww675tvqMpDUautkYNkwIvYR3XZjLz6WbEx-yC0oXfMyuMlr7o4mvxvwsWcIpx-azk2KHLYYiwgoYfxOKMrAwmM219blhIUMvoASdXl2y9mrVjNYCLOQuelRlEbGfcT0laISmsZhnSXmeRgY-zOPoDoHY3CkzPhDajvzcJEMRQalkfIKXVZ-jBl3Q-kwnfnbKBaPqBeP6VWuyBZKnk"/>
                  <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500"></div>
                </div>
              </FadeIn>
            </div>
            {/* Node point */}
            <div className="hidden md:flex absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-secondary rounded-none border-4 border-background z-10"></div>
            <div className="pl-0 md:pl-16">
              <FadeIn direction="left" delay={0.2}>
                <span className="font-meta-small text-meta-small text-secondary block mb-2">02 / DEVELOPMENT</span>
                <h3 className="font-h3-card text-h3-card text-text-primary mb-4">Schematic Design</h3>
                <p className="font-body-default text-body-default text-text-secondary">Iterative exploration of spatial arrangements and massing strategies, presented through precise drawings and digital models.</p>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-xl border-t border-border-divider">
        <FadeIn direction="up">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-h2-section text-h2-section text-text-primary mb-6">Ready to Discuss Your Project?</h2>
            <p className="font-body-default text-body-default text-text-secondary mb-10">
              Engage with us to explore how our architectural expertise can realize your vision with structural clarity and aesthetic restraint.
            </p>
            <Link href="/contact" className="bg-primary text-on-primary hover:bg-accent-hover transition-colors duration-300 px-8 py-4 font-button-nav text-button-nav uppercase tracking-widest inline-flex items-center gap-3">
              Book a Consultation
              <span className="material-symbols-outlined" data-icon="arrow_forward">arrow_forward</span>
            </Link>
          </div>
        </FadeIn>
      </section>
    </main>
  );
}
