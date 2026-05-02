import Link from 'next/link';

export default function About() {
  return (
    <main className="flex-grow w-full max-w-[1440px] mx-auto px-8 py-xl flex flex-col gap-xl">
      {/* Header Section */}
      <header className="flex flex-col gap-md">
        <h1 className="font-h1-hero text-h1-hero text-text-primary">About the Architect</h1>
        <div className="h-px w-full bg-border-divider"></div>
      </header>
      
      {/* Bio Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-xl items-start">
        <div className="relative w-full aspect-[3/4] bg-surface-container overflow-hidden group">
          <img alt="Professional headshot of an architect" className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500 ease-in-out" data-alt="Professional headshot of a male architect in a modern minimalist office setting, wearing a sharp dark blazer, soft natural lighting, structural background, high contrast, crisp focus" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_G2720oQNDPL9t8ekCyfIm2vKFcEntPbq-ds4pmvlt5N0N2PjFTDFuYihABcArtXL-lDSDa4cR8d0tOrLTo6M2yU6t2GtGwzIfpk0c9ZCaJrSbe5xMWsYTGZfLG_DSnnFCV-OBNRiWkaqx8gOvbQDa4x2OnRvyBbLKbxB6BvZvTJON2js39pokrcpWAiE1QV3i7E9oxdxpNWsTDtd3jEI5ja0HUq1GVm_-eGeIX4ZUbXp_toXX303TDZ6JxTEe4PfCJV9HXVStGg"/>
        </div>
        <div className="flex flex-col gap-lg pt-md">
          <div className="flex flex-col gap-md font-body-lg text-body-lg text-text-primary">
            <p>
              With over a decade of experience bridging the gap between theoretical design and structural reality, I specialize in creating spaces that command attention while remaining functionally invisible. My approach is rooted in the philosophy that architecture should serve as a silent gallery for human interaction, utilizing minimalist geometries, brutalist material honesty, and precise spatial planning.
            </p>
            <p className="text-text-secondary">
              Every project is an exercise in restraint and clarity. By adhering strictly to structural grids and leveraging high-contrast material palettes—often juxtaposing raw concrete or Corten steel against stark white canvases—I strive to deliver technical excellence that evokes a deep sense of calm and professionalism.
            </p>
          </div>
          <div>
            <button className="inline-flex items-center justify-center px-6 py-3 border border-primary text-primary font-button-nav text-button-nav hover:bg-bg-alt transition-colors duration-300">
              Download Resume
            </button>
          </div>
        </div>
      </section>
      
      <div className="h-px w-full bg-border-divider"></div>
      
      {/* Credentials Section */}
      <section className="flex flex-col gap-lg">
        <h2 className="font-h2-section text-h2-section text-text-primary">Credentials</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
          <div className="p-md bg-surface border border-border-divider flex flex-col gap-sm hover:border-primary transition-colors duration-300 group">
            <span className="material-symbols-outlined text-3xl text-secondary group-hover:text-primary transition-colors">architecture</span>
            <h3 className="font-h3-card text-h3-card text-text-primary">Licensed Architect</h3>
            <p className="font-meta-small text-meta-small text-text-secondary uppercase">AIA Member, 2015</p>
          </div>
          <div className="p-md bg-surface border border-border-divider flex flex-col gap-sm hover:border-primary transition-colors duration-300 group">
            <span className="material-symbols-outlined text-3xl text-secondary group-hover:text-primary transition-colors">energy_savings_leaf</span>
            <h3 className="font-h3-card text-h3-card text-text-primary">LEED AP BD+C</h3>
            <p className="font-meta-small text-meta-small text-text-secondary uppercase">USGBC, 2017</p>
          </div>
          <div className="p-md bg-surface border border-border-divider flex flex-col gap-sm hover:border-primary transition-colors duration-300 group">
            <span className="material-symbols-outlined text-3xl text-secondary group-hover:text-primary transition-colors">domain</span>
            <h3 className="font-h3-card text-h3-card text-text-primary">NCARB Certified</h3>
            <p className="font-meta-small text-meta-small text-text-secondary uppercase">National Council, 2016</p>
          </div>
          <div className="p-md bg-surface border border-border-divider flex flex-col gap-sm hover:border-primary transition-colors duration-300 group">
            <span className="material-symbols-outlined text-3xl text-secondary group-hover:text-primary transition-colors">engineering</span>
            <h3 className="font-h3-card text-h3-card text-text-primary">Struct. Eng. (PE)</h3>
            <p className="font-meta-small text-meta-small text-text-secondary uppercase">State Board, 2018</p>
          </div>
        </div>
      </section>
      
      <div className="h-px w-full bg-border-divider"></div>
      
      {/* Technical Toolkit Section */}
      <section className="flex flex-col gap-lg pb-xl">
        <h2 className="font-h2-section text-h2-section text-text-primary">Technical Toolkit</h2>
        <div className="flex flex-wrap gap-md items-center justify-start opacity-70 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
          <div className="px-6 py-4 border border-border-divider font-h3-card text-h3-card font-bold tracking-tighter">AutoCAD</div>
          <div className="px-6 py-4 border border-border-divider font-h3-card text-h3-card font-bold tracking-tighter">Revit</div>
          <div className="px-6 py-4 border border-border-divider font-h3-card text-h3-card font-bold tracking-tighter">Rhino</div>
          <div className="px-6 py-4 border border-border-divider font-h3-card text-h3-card font-bold tracking-tighter">SketchUp</div>
        </div>
      </section>
    </main>
  );
}
