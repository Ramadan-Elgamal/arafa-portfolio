import FadeIn from '@/components/FadeIn';

export default function Contact() {
  return (
    <main className="w-full max-w-[1440px] mx-auto px-8 py-xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
        {/* Left Column: Contact Info (40%) */}
        <div className="lg:col-span-5 flex flex-col pt-4">
          <FadeIn direction="right">
            <h1 className="font-h1-hero text-h1-hero text-primary mb-xl max-w-sm">
              Start a Conversation
            </h1>
          </FadeIn>
          <div className="flex flex-col gap-lg mt-auto pb-8">
            <FadeIn direction="up" delay={0.1}>
              <div className="flex flex-col gap-xs">
                <span className="font-meta-small text-meta-small text-text-secondary uppercase">Email</span>
                <a className="font-body-lg text-body-lg text-primary hover:text-secondary transition-colors duration-300 w-fit" href="mailto:hello@abdallaharafa.com">
                  hello@abdallaharafa.com
                </a>
              </div>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <div className="flex flex-col gap-xs">
                <span className="font-meta-small text-meta-small text-text-secondary uppercase">Phone</span>
                <a className="font-body-lg text-body-lg text-primary hover:text-secondary transition-colors duration-300 w-fit" href="tel:+201006673677">
                  +201006673677
                </a>
              </div>
            </FadeIn>
            <FadeIn direction="up" delay={0.3}>
              <div className="flex gap-6 mt-md pt-md border-t border-border-divider">
                <a className="font-button-nav text-button-nav text-primary hover:text-secondary transition-colors duration-300 uppercase" href="#">Instagram</a>
                <a className="font-button-nav text-button-nav text-primary hover:text-secondary transition-colors duration-300 uppercase" href="#">LinkedIn</a>
                <a className="font-button-nav text-button-nav text-primary hover:text-secondary transition-colors duration-300 uppercase" href="#">Behance</a>
              </div>
            </FadeIn>
          </div>
        </div>
        
        {/* Right Column: Form (60%) */}
        <div className="lg:col-span-7 lg:pl-12">
          <form className="flex flex-col gap-10">
            {/* Name Input */}
            <FadeIn direction="left" delay={0.1}>
              <div className="relative pt-6 group">
                <input className="peer w-full border-0 border-b border-border-divider bg-transparent py-3 placeholder-transparent focus:border-b-2 focus:border-secondary focus:ring-0 transition-all text-primary font-body-lg text-body-lg" id="name" name="name" placeholder="Name" required={true} type="text"/>
                <label className="absolute left-0 top-2 text-text-secondary font-meta-small text-meta-small uppercase tracking-wider transition-all peer-placeholder-shown:top-9 peer-placeholder-shown:text-body-default peer-placeholder-shown:font-body-default peer-placeholder-shown:normal-case peer-focus:top-2 peer-focus:text-meta-small peer-focus:font-meta-small peer-focus:uppercase peer-focus:text-secondary" htmlFor="name">
                  Name
                </label>
              </div>
            </FadeIn>
            
            {/* Email Input */}
            <FadeIn direction="left" delay={0.2}>
              <div className="relative pt-6 group">
                <input className="peer w-full border-0 border-b border-border-divider bg-transparent py-3 placeholder-transparent focus:border-b-2 focus:border-secondary focus:ring-0 transition-all text-primary font-body-lg text-body-lg" id="email" name="email" placeholder="Email Address" required={true} type="email"/>
                <label className="absolute left-0 top-2 text-text-secondary font-meta-small text-meta-small uppercase tracking-wider transition-all peer-placeholder-shown:top-9 peer-placeholder-shown:text-body-default peer-placeholder-shown:font-body-default peer-placeholder-shown:normal-case peer-focus:top-2 peer-focus:text-meta-small peer-focus:font-meta-small peer-focus:uppercase peer-focus:text-secondary" htmlFor="email">
                  Email Address
                </label>
              </div>
            </FadeIn>
            
            {/* Grid for Dropdowns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
              {/* Project Type */}
              <FadeIn direction="left" delay={0.3}>
                <div className="relative pt-6 group">
                  <select className="peer w-full border-0 border-b border-border-divider bg-transparent py-3 text-primary font-body-lg text-body-lg focus:border-b-2 focus:border-secondary focus:ring-0 transition-all appearance-none cursor-pointer" id="project_type" name="project_type" required={true} defaultValue="">
                    <option disabled={true} hidden={true} value=""></option>
                    <option value="branding">Branding</option>
                    <option value="web">Web Design</option>
                    <option value="architecture">Architecture Visualization</option>
                    <option value="other">Other</option>
                  </select>
                  <label className="absolute left-0 top-2 text-text-secondary font-meta-small text-meta-small uppercase tracking-wider transition-all peer-focus:text-secondary" htmlFor="project_type">
                    Project Type
                  </label>
                  <span className="material-symbols-outlined absolute right-0 top-10 pointer-events-none text-text-secondary" data-icon="expand_more">expand_more</span>
                </div>
              </FadeIn>
              
              {/* Budget */}
              <FadeIn direction="left" delay={0.4}>
                <div className="relative pt-6 group">
                  <select className="peer w-full border-0 border-b border-border-divider bg-transparent py-3 text-primary font-body-lg text-body-lg focus:border-b-2 focus:border-secondary focus:ring-0 transition-all appearance-none cursor-pointer" id="budget" name="budget" required={true} defaultValue="">
                    <option disabled={true} hidden={true} value=""></option>
                    <option value="small">&lt; $5k</option>
                    <option value="medium">$5k - $10k</option>
                    <option value="large">$10k - $25k</option>
                    <option value="xlarge">$25k+</option>
                  </select>
                  <label className="absolute left-0 top-2 text-text-secondary font-meta-small text-meta-small uppercase tracking-wider transition-all peer-focus:text-secondary" htmlFor="budget">
                    Estimated Budget
                  </label>
                  <span className="material-symbols-outlined absolute right-0 top-10 pointer-events-none text-text-secondary" data-icon="expand_more">expand_more</span>
                </div>
              </FadeIn>
            </div>
            
            {/* Message Textarea */}
            <FadeIn direction="up" delay={0.5}>
              <div className="relative pt-6 group">
                <textarea className="peer w-full border-0 border-b border-border-divider bg-transparent py-3 placeholder-transparent focus:border-b-2 focus:border-secondary focus:ring-0 transition-all text-primary font-body-lg text-body-lg resize-none" id="message" name="message" placeholder="Message" required={true} rows={4}></textarea>
                <label className="absolute left-0 top-2 text-text-secondary font-meta-small text-meta-small uppercase tracking-wider transition-all peer-placeholder-shown:top-9 peer-placeholder-shown:text-body-default peer-placeholder-shown:font-body-default peer-placeholder-shown:normal-case peer-focus:top-2 peer-focus:text-meta-small peer-focus:font-meta-small peer-focus:uppercase peer-focus:text-secondary" htmlFor="message">
                  Tell me about your project
                </label>
              </div>
            </FadeIn>
            
            {/* Submit Button */}
            <FadeIn direction="up" delay={0.6}>
              <div className="pt-8">
                <button className="bg-secondary text-on-secondary font-button-nav text-button-nav px-12 py-5 uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2" type="submit">
                  Submit Inquiry
                </button>
              </div>
            </FadeIn>
          </form>
        </div>
      </div>
    </main>
  );
}
