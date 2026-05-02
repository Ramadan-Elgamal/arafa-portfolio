"use client";

import Link from 'next/link';
import { useState } from 'react';

const projectsData = [
  {
    id: 1,
    title: 'The Glass Pavilion',
    category: 'Residential',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuChOPqPPiZrOqTZR-IppP1P5_UOM9xB3q8GQc6YiVVtkmQO5tTNK5k2VWEXB_4FpMWcE0pdGtl9dhByS4OMwTrtG-CJ_WMa78YKt9zDAC4yUDIEI29OdCWG5qo4ZmaycKTlgYWaGmUnpybmhfVSoJfbDHEs26TgWRG-rRA_ZL8YMt4Y34DMz5CwLn7e7rFdm29RMTTOPXQjYPsXw78WWv7dg4D2hxOrX6GUZlUdp3bK86aQTTiSCd66qdvXMpKx3QH7oV7why8XRFU',
    alt: 'modern minimalist residential architecture exterior concrete glass straight lines daylight'
  },
  {
    id: 2,
    title: 'Apex Tower',
    category: 'Commercial',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCCOHja1-nZTUY6qLpfbWn2h90UeXbzaC4L4dThdWduqUnrbkoQWsyIJIi-COxOB6iRma8c-21GS7VNZR_okfAXzf8-MK6hXXNfonc3XyL9_kt4DYK_kFwqmuqrnLlzX6YssqlCHMZ8Hr-9SFd142luQVQu9j4IKMMI8VTb9ZM3Be7llyRn3kcjS-xTCI6mE5IHqhLWn7d1eNURN2WXaRKLyO99ga6HPieveem4yPOKwCByZuv5S6uzcmGU81MX3LtgzsNsfqbBA0c',
    alt: 'commercial office building glass facade looking up blue sky modern architecture'
  },
  {
    id: 3,
    title: 'Concrete Sanctum',
    category: 'Residential',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAf07Iv0UpnRFW2dnuE7jdW6n-AzzrWCmvq5gW1WgBzZHrZlRyEjDAu9kPgRONRHurJlIdKBzUGPUPL0NI-LIgsxvUvEoaKogKkfDz5GnSjMw_U6AdTBR6i0eRKwVTGR9MCB3vvMDF0gBwJJEzE0NxV3yvHRVAZUV3Eu__Gi9Lzk8Xi8iezZCCzkz3I5-8VaiUKn577xd-ybKV2SesQ3gtx7n13boYWvHzhVeyCg-xvm02yurqvby67LP5Mq1e061NkY8WX5N_uiGY',
    alt: 'modern brutalist concrete interior minimalist design warm lighting'
  },
  {
    id: 4,
    title: 'Civic Square Redesign',
    category: 'Urban',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDHUqLKaRlFDkyPIiCJgWO5AqdHFqlykKJ8QuaZNnrZlgd8EdMrDcjgdCIPHyMdjTjaNB4bLEuCxk0t74cZ1UNXVZcuvVmUpIUPfKtCjx4BfoCzNcSt4wK4AKvZZ-ao-GW3OYoLLDCkvP7oFcfLw-PKw4f6d90pfel4xbxTHtUcMG7KT00U1oW2r7Sbr-5ogUjgXfSzzCZNt92X3RtWFXpD2WgzbTzMFJXrS6ykFAMSySWgZy_9Acgimirf7k98VU8FKUYiehZDoI4',
    alt: 'urban plaza concrete stairs modern landscape design public space'
  },
  {
    id: 5,
    title: 'Lumina Loft',
    category: 'Residential',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB8zsa6LJgFUX_xzoOsMP9ksAXpngbgnNAB0C63fmprokC6Fle2ArkCk74ui_d47BwqGA_7eTkbK-6XE_xa_n1LI6ZOa13S5oX_kETDSW4zCNn72clrE_wJoPcp10929sGT2z6sLb20kBtqk3yfrafohkTko1xsZ2sBuWqpNlOg2P4eXsK2ybxanbaBsOI2CvtQ8x3kHqSSMu1JTYxMVP3PiQ3KUka7V1cdMklKtZrNWQNtJJ3wGvmYoeESb0Rk677rPq58jp0JCnI',
    alt: 'minimalist interior apartment clean lines light wood white walls natural light'
  },
  {
    id: 6,
    title: 'Nexus Headquarters',
    category: 'Commercial',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuANuyuwLPauSI4AD4gVuLLpZFQx6Phk8v-4Q1W7gqp6JQWgS8NzVeukJxy_-aUB471maEYCFWjyK6WALoMgkzyzkGuUSfVwbUpJvMl_4EIOCHdbYC4PqG533a7LWeAy0GVDjlzGxCMK5YMCnq2McOTRa0PrZzpvQMBCTg7yjurd7tmvXbC8I6JemEjAJrwamXL4wVQbXPiQqKygimWRub3UHoHupe505kEVRA3wUX0Wt3gVo3f6t9WCRxNJy_0VAtCcA2inE3jB9lY',
    alt: 'modern tech office space open plan industrial ceiling glass partitions'
  }
];

const filters = ['All', 'Residential', 'Commercial', 'Urban'];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = activeFilter === 'All' 
    ? projectsData 
    : projectsData.filter(project => project.category === activeFilter);

  return (
    <main className="flex-grow flex flex-col">
      {/* Page Header */}
      <section className="w-full max-w-[1440px] mx-auto px-8 pt-xl pb-md">
        <h1 className="font-h1-hero text-h1-hero text-primary">Selected Works</h1>
      </section>

      {/* Filter Bar */}
      <section className="w-full max-w-[1440px] mx-auto px-8 pb-lg sticky top-[80px] bg-background z-40 py-4">
        <div className="flex flex-wrap gap-4">
          {filters.map((filter) => (
            <button 
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 rounded-full border transition-colors snappy 0.3s ease-in-out font-meta-small text-meta-small ${
                activeFilter === filter 
                  ? 'border-primary bg-primary text-on-primary' 
                  : 'border-outline text-text-secondary hover:border-primary hover:text-primary'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </section>

      {/* Project Grid */}
      <section className="w-full max-w-[1440px] mx-auto px-8 pb-xl min-h-[50vh]">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-sm space-y-sm">
          {filteredProjects.map((project) => (
            <article key={project.id} className="relative group overflow-hidden break-inside-avoid">
              <img 
                alt="Project Image" 
                className="w-full h-auto object-cover" 
                data-alt={project.alt} 
                src={project.image}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="font-h3-card text-h3-card text-white mb-2">{project.title}</h3>
                  <p className="font-meta-small text-meta-small text-white/80 uppercase tracking-widest">{project.category}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
        {filteredProjects.length === 0 && (
          <div className="w-full text-center py-12 text-zinc-500">
            No projects found in this category.
          </div>
        )}
      </section>

      {/* Bottom CTA */}
      <section className="w-full max-w-[1440px] mx-auto px-8 py-xl flex flex-col items-center justify-center text-center border-t border-border-divider">
        <h2 className="font-h2-section text-h2-section text-primary mb-8 max-w-2xl">See a fit for your project?</h2>
        <Link href="/contact" className="inline-flex bg-primary text-on-primary hover:bg-accent-hover transition-all duration-300 snappy 0.3s ease-in-out px-10 py-4 font-button-nav text-button-nav rounded">
          Contact
        </Link>
      </section>
    </main>
  );
}
