import React, { useState } from 'react';
import { BookOpen, ExternalLink, ShoppingBag } from 'lucide-react';
import { EbookItem } from '../types';

interface EbooksSectionProps {
  ebooks: EbookItem[];
}

export const EbooksSection: React.FC<EbooksSectionProps> = ({ ebooks }) => {
  const [failedCovers, setFailedCovers] = useState<Record<string, boolean>>({});
  const [squareCovers, setSquareCovers] = useState<Record<string, boolean>>({});

  return (
    <section
      id="ebooks"
      className="py-16 lg:py-20 bg-gradient-to-b from-white via-blue-50/35 to-white border-b border-slate-200 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10 lg:mb-12">
          <p className="text-xs sm:text-sm font-semibold text-amber-700 mb-2">
            Digital Publications &amp; Study Guides
          </p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#0A2463] tracking-tight text-balance">
            E-Book Sell
          </h2>
          <p className="text-slate-600 text-base mt-2.5 leading-relaxed">
            Explore our curated digital books and study editions available for instant download.
          </p>
        </div>

        {ebooks.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
            <p className="font-display font-semibold text-[#0A2463] text-lg">
              No e-books published yet
            </p>
            <p className="text-slate-600 text-sm mt-1">
              Add digital books anytime from the Manage E-Books tab in the Admin Panel.
            </p>
          </div>
        ) : (
          <div className="flex flex-wrap justify-center lg:justify-start gap-7">
            {ebooks.map((ebook) => {
              const hasValidImage = Boolean(ebook.coverImageUrl) && !failedCovers[ebook.id];
              const isSquareOrWide = Boolean(squareCovers[ebook.id]);

              return (
                <a
                  key={ebook.id}
                  href={ebook.buyNowUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-full sm:w-[calc(50%-14px)] lg:w-[calc(33.333%-19px)] xl:w-[calc(25%-21px)] max-w-[330px] flex flex-col justify-between rounded-xl border border-slate-200 bg-white overflow-hidden shadow-xs hover:shadow-md hover:border-[#1E40AF] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A2463] focus-visible:ring-offset-2"
                >
                  <div>
                    {/* 3:4 Book Cover Preview */}
                    <div className="aspect-[3/4] w-full bg-[#071739] overflow-hidden border-b border-slate-200 relative flex items-center justify-center">
                      {hasValidImage ? (
                        <img
                          src={ebook.coverImageUrl}
                          alt={ebook.title}
                          referrerPolicy="no-referrer"
                          onLoad={(e) => {
                            const img = e.currentTarget;
                            if (
                              img.naturalWidth &&
                              img.naturalHeight &&
                              img.naturalWidth / img.naturalHeight >= 0.9
                            ) {
                              setSquareCovers((prev) =>
                                prev[ebook.id] ? prev : { ...prev, [ebook.id]: true }
                              );
                            }
                          }}
                          onError={() =>
                            setFailedCovers((prev) => ({ ...prev, [ebook.id]: true }))
                          }
                          className={`w-full h-full ${isSquareOrWide ? 'object-contain' : 'object-cover'}`}
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-b from-[#071739] via-[#0A2463] to-[#1E3A8A] p-6 flex flex-col items-center justify-between text-center text-white relative">
                          <div className="w-full flex items-center justify-center pt-2">
                            <span className="text-[11px] font-medium tracking-widest uppercase text-amber-300/90">
                              JIT Digital Edition
                            </span>
                          </div>

                          <div className="space-y-4 my-auto">
                            <div className="w-16 h-16 mx-auto rounded-full bg-amber-400/15 border border-amber-300/40 flex items-center justify-center text-[#F59E0B]">
                              <BookOpen className="w-8 h-8" aria-hidden="true" />
                            </div>
                            <h3 className="font-display font-bold text-xl leading-snug text-amber-200 px-2">
                              {ebook.title}
                            </h3>
                          </div>

                          <div className="w-full border-t border-amber-400/30 pt-3">
                            <p className="text-xs font-semibold tracking-wide text-amber-200 uppercase">
                              {ebook.author || 'Jharna Institute of Technology'}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Book Title & Writer Name */}
                    <div className="px-5 pt-5 pb-3">
                      <p className="text-xs font-medium text-slate-500 mb-1">
                        Digital E-Book · Instant Access
                      </p>
                      <h3 className="font-display font-extrabold text-lg text-[#0A2463] tracking-tight leading-snug">
                        {ebook.title}
                      </h3>
                      {ebook.author && (
                        <p className="text-sm font-medium text-slate-600 mt-1">
                          By <span className="text-slate-800 font-semibold">{ebook.author}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Prominent Full-Width BUY NOW Button */}
                  <div className="px-5 pb-5 pt-2">
                    <span className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#F59E0B] group-hover:bg-amber-400 text-slate-950 text-sm font-extrabold tracking-wide transition-colors duration-150 whitespace-nowrap">
                      <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>BUY NOW</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
