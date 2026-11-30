import React, {useEffect, useRef, useState} from 'react';
import {Check, ChevronDown} from 'lucide-react';
import {LANGUAGES, LangCode} from '../i18n/types';
import {useI18n} from '../i18n';

export const LanguageSwitcher: React.FC = () => {
  const {lang, setLang, t} = useI18n();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const active = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const handleSelect = (code: LangCode) => {
    setLang(code);
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t.languageLabel}: ${active.label}`}
        className="min-h-[42px] inline-flex items-center gap-1.5 rounded-xl bg-[#23402d] hover:bg-[#2d5a3c] border border-white/15 text-[#fdfbf7] px-3 py-2 text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer"
      >
        <span className="text-base leading-none" aria-hidden="true">
          {active.flag}
        </span>
        <span className="hidden md:inline">{active.label}</span>
        <span className="md:hidden">{active.shortLabel}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 opacity-80 transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={t.languageLabel}
          className="absolute right-0 mt-2 w-48 rounded-2xl bg-[#fdfbf7] text-[#1f2922] border border-[#ddd2bc] shadow-2xl py-1.5 z-50 overflow-hidden"
        >
          {LANGUAGES.map((item) => {
            const isSelected = item.code === lang;
            return (
              <button
                key={item.code}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => handleSelect(item.code)}
                className={`w-full min-h-[42px] px-3.5 py-2 flex items-center justify-between gap-2 text-left text-sm transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#e8f2eb] text-[#1b3022] font-bold'
                    : 'text-[#2b382f] hover:bg-[#f5f0e6] font-medium'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span className="text-lg leading-none" aria-hidden="true">
                    {item.flag}
                  </span>
                  <span>{item.label}</span>
                </span>
                {isSelected && <Check className="w-4 h-4 text-[#2d5a3c] shrink-0" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
