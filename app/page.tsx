import Link from 'next/link';
import FadeIn from '@/components/FadeIn';

export default function Home() {
  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center bg-bg-alt overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img alt="High resolution 3D architectural render of a modern minimalist concrete home with large glass windows at dawn, soft natural lighting" className="w-full h-full object-cover object-center" data-alt="High resolution 3D architectural render of a modern minimalist concrete home with large glass windows at dawn, soft natural lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBEZXiCjh0hGXOBTQG1lS3jDom3PJYAhhPpREqZrRB_jUg1cbpC4j5LZoWp4S1p24295L437D8ikKDoOTSQgY0F0kljko7EWDPBzKw_g12IPsHVgyNTlVUF6VSx4Nxhgv0lFy03HLBleDHNAExRUHRRO_qsrjwZGcZdguMVXHvNMnQ-2VmDPBNkRlvuw9H2495aZ7dn1u2DcgVByeVdXXYaV3yNQQ3VGHst9bBskh66zrQSxjPyCEUa2U9Nk_LO3h7YSUfPH2Qk2og"/>
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
        {/* Content */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-8 flex flex-col items-start justify-center pt-20">
          <FadeIn direction="up" delay={0.2}>
            <h1 className="font-h1-hero text-h1-hero text-white max-w-4xl mb-8">
              Engineering spaces that transcend utility.
            </h1>
          </FadeIn>
          <FadeIn direction="up" delay={0.4}>
            <Link className="inline-flex items-center justify-center bg-corten text-white hover:bg-accent-hover transition-colors duration-300 px-8 py-4 font-button-nav text-button-nav uppercase tracking-wider" href="/projects">
              View Full Portfolio
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-xl bg-bg-main px-8">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn direction="up">
            <p className="font-body-lg text-body-lg text-text-secondary leading-relaxed">
              Architecture is the silent framework of human experience. We design structures that respect their environment, optimize material integrity, and elevate daily life through deliberate proportion and light. Every project is an exercise in rigorous simplification.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-xl bg-bg-alt px-8" id="portfolio">
        <div className="max-w-[1440px] mx-auto">
          <FadeIn direction="up">
            <div className="flex justify-between items-end mb-16">
              <h2 className="font-h2-section text-h2-section text-text-primary">Featured Work</h2>
              <div className="flex gap-4">
                <button className="px-4 py-2 border-2 border-primary text-primary font-button-nav text-button-nav bg-transparent hover:bg-primary hover:text-white transition-colors duration-300">All</button>
                <button className="px-4 py-2 border border-border-divider text-text-secondary font-button-nav text-button-nav hover:border-primary hover:text-primary transition-colors duration-300">Residential</button>
                <button className="px-4 py-2 border border-border-divider text-text-secondary font-button-nav text-button-nav hover:border-primary hover:text-primary transition-colors duration-300">Commercial</button>
              </div>
            </div>
          </FadeIn>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Project Card 1 */}
            <FadeIn direction="up" delay={0.1}>
              <Link className="group relative overflow-hidden block aspect-[3/4] bg-surface-container-high" href="/projects">
                <img alt="Modern minimalist interior with sharp lines, concrete walls, and warm wooden accents" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Modern minimalist interior with sharp lines, concrete walls, and warm wooden accents" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQHsuVelOPhTrZBtdr36CLEkam8b2oMwkvqjQS8hgu1GeFjhgER5I-c4XoN8Kc9CTB5jaV1LwIfA_8ZMmdp6g3kFHQlezVJh-KbmBttVjZTAebDBk2f0IHwrlGZWmVc5lRpwD4Nk0R33LLARGj02afoTe5p02k7o2MQsJq5BhT0A7m4I43lUz_uQjSIhTyOi28qPEDn8ObViT-tvhOwXBW5xqs_38adO01AQlqoZPvfKaS9bCBct-fv5bfd78yXTkvGKxQIAXFbD0"/>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8 translate-y-4 md:group-hover:translate-y-0">
                  <span className="font-meta-small text-meta-small text-gray-300 uppercase tracking-widest mb-2">Residential</span>
                  <h3 className="font-h3-card text-h3-card text-white">The Concrete Canvas</h3>
                </div>
                {/* Mobile persistent metadata */}
                <div className="md:hidden absolute bottom-0 left-0 right-0 bg-white p-4 border-t border-border-divider">
                  <span className="font-meta-small text-meta-small text-text-secondary uppercase tracking-widest mb-1 block">Residential</span>
                  <h3 className="font-body-lg text-body-lg text-text-primary font-semibold">The Concrete Canvas</h3>
                </div>
              </Link>
            </FadeIn>
            
            {/* Project Card 2 */}
            <FadeIn direction="up" delay={0.2}>
              <Link className="group relative overflow-hidden block aspect-[3/4] bg-surface-container-high" href="/projects">
                <img alt="Brutalist commercial building exterior with dramatic shadows and sharp geometric angles" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Brutalist commercial building exterior with dramatic shadows and sharp geometric angles" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCy-vkkO_K_FsHzN7pP_eWw1lU2SdXJIcuVwkANW-CnKYhfmL32bOtqwVozD2NK2YafUIqPhStdyvlnz-kqP3qs2MJcPn3zNuKsxArwqraEOomLToIyHTsJ5jYY-Kjq4ehd-RtVOveUDaUdKPIS5s5pRD3bhzQ1yXVzV0EC9UrkM6-sP6iSMilfc98IP6P87ys1Xw8xzJ84D2n_BNCp5DxOq4zXi7YRj4z1hTzxg5GeWHSnUskYpxQ009B_meHrivsSQGf39QBX7ug"/>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8 translate-y-4 md:group-hover:translate-y-0">
                  <span className="font-meta-small text-meta-small text-gray-300 uppercase tracking-widest mb-2">Commercial</span>
                  <h3 className="font-h3-card text-h3-card text-white">Apex Tower</h3>
                </div>
                <div className="md:hidden absolute bottom-0 left-0 right-0 bg-white p-4 border-t border-border-divider">
                  <span className="font-meta-small text-meta-small text-text-secondary uppercase tracking-widest mb-1 block">Commercial</span>
                  <h3 className="font-body-lg text-body-lg text-text-primary font-semibold">Apex Tower</h3>
                </div>
              </Link>
            </FadeIn>
            
            {/* Project Card 3 */}
            <FadeIn direction="up" delay={0.3}>
              <Link className="group relative overflow-hidden block aspect-[3/4] bg-surface-container-high" href="/projects">
                <img alt="Serene modern pavilion seamlessly integrated into a forest landscape, twilight lighting" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Serene modern pavilion seamlessly integrated into a forest landscape, twilight lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBebw4fv-Bg5yooKOmpBL1HLUmVesGefF5drNxNNSPgu52X9925NZhaSoSHBXUr9ZKLntP-a5V9M7s3FO011FvifMinkyfhi86m3Xd6LIrEz4aL86BjpfoaRx2-YaKOCFK1NzREgXu2ArGddYbNxq3walYqlN9ar3nFo4eomNHGe2OLFlhOPjAAi6KebaK1-p0gDkk7nKF_1nq46AHEgRwcXFkKLrLCLwde4GqgtR9J9MszHl8Y8hbrnwVaW4VQmWh8bUTRsH6dY3g"/>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8 translate-y-4 md:group-hover:translate-y-0">
                  <span className="font-meta-small text-meta-small text-gray-300 uppercase tracking-widest mb-2">Cultural</span>
                  <h3 className="font-h3-card text-h3-card text-white">Forest Pavilion</h3>
                </div>
                <div className="md:hidden absolute bottom-0 left-0 right-0 bg-white p-4 border-t border-border-divider">
                  <span className="font-meta-small text-meta-small text-text-secondary uppercase tracking-widest mb-1 block">Cultural</span>
                  <h3 className="font-body-lg text-body-lg text-text-primary font-semibold">Forest Pavilion</h3>
                </div>
              </Link>
            </FadeIn>
          </div>
          
          <div className="mt-16 flex justify-center">
            <FadeIn direction="up">
              <Link className="group flex items-center gap-2 font-button-nav text-button-nav text-primary hover:text-corten transition-colors pb-1 border-b border-primary hover:border-corten" href="/projects">
                View All Projects
                <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">arrow_forward</span>
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Trust Banner */}
      <section className="py-24 border-y border-border-divider bg-bg-main px-8">
        <div className="max-w-[1440px] mx-auto flex flex-col items-center">
          <FadeIn direction="up">
            <span className="font-meta-small text-meta-small text-text-secondary uppercase tracking-widest mb-12 block text-center">Recognized By</span>
          </FadeIn>
          <div className="flex flex-wrap justify-center items-center gap-16 md:gap-32 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <FadeIn direction="up" delay={0.1}><h3 className="font-h3-card text-h3-card font-bold text-zinc-400 hover:text-zinc-900 transition-colors">AIA</h3></FadeIn>
            <FadeIn direction="up" delay={0.2}><h3 className="font-h3-card text-h3-card font-bold text-zinc-400 hover:text-zinc-900 transition-colors">LEED</h3></FadeIn>
            <FadeIn direction="up" delay={0.3}><h3 className="font-h3-card text-h3-card font-bold text-zinc-400 hover:text-zinc-900 transition-colors">ArchDaily</h3></FadeIn>
            <FadeIn direction="up" delay={0.4}><h3 className="font-h3-card text-h3-card font-bold text-zinc-400 hover:text-zinc-900 transition-colors">Forbes</h3></FadeIn>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-xl bg-bg-alt px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <FadeIn direction="up">
            <h2 className="font-h1-hero text-h1-hero text-text-primary mb-8">Ready to build?</h2>
          </FadeIn>
          <FadeIn direction="up" delay={0.2}>
            <Link className="inline-flex items-center justify-center bg-corten text-white hover:bg-accent-hover transition-colors duration-300 px-10 py-5 font-button-nav text-button-nav uppercase tracking-wider" href="/contact">
              Discuss Project
            </Link>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
