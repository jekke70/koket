import React, {useEffect, useState} from 'react';
import {Check, Copy, Plus, ShoppingBasket, Trash2, X} from 'lucide-react';
import {useI18n} from '../i18n';
import {ShoppingItem} from '../types';
import {buildClipboardShoppingText, formatAmount} from '../utils/recipeUtils';

interface ShoppingListDrawerProps {
  open: boolean;
  items: ShoppingItem[];
  onClose: () => void;
  onToggleItem: (id: string) => void;
  onRemoveItem: (id: string) => void;
  onAddManualItem: (name: string) => void;
  onClearChecked: () => void;
  onClearAll: () => void;
}

const GROUP_ORDER = [
  'Grönsaker & frukt',
  'Kyl & mejeri',
  'Kött, fisk & vego',
  'Bröd & övrigt',
  'Skafferi & kryddor',
];

export const ShoppingListDrawer: React.FC<ShoppingListDrawerProps> = ({
  open,
  items,
  onClose,
  onToggleItem,
  onRemoveItem,
  onAddManualItem,
  onClearChecked,
  onClearAll,
}) => {
  const {t} = useI18n();
  const [manualInput, setManualInput] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const uncheckedCount = items.filter((i) => !i.checked).length;
  const checkedCount = items.length - uncheckedCount;

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = manualInput.trim();
    if (!trimmed) return;
    onAddManualItem(trimmed);
    setManualInput('');
  };

  const handleCopy = async () => {
    const text = buildClipboardShoppingText(items, {
      title: t.shoppingClipboardTitle,
      checkedHeading: t.shoppingClipboardChecked,
      groupLabels: t.shoppingGroups,
    });
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        throw new Error('Clipboard API unavailable');
      }
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  // Group items by store section
  const grouped = new Map<string, ShoppingItem[]>();
  for (const item of items) {
    const g = item.group || 'Skafferi & kryddor';
    if (!grouped.has(g)) grouped.set(g, []);
    grouped.get(g)!.push(item);
  }
  const sortedGroups = Array.from(grouped.entries()).sort(([a], [b]) => {
    const ia = GROUP_ORDER.indexOf(a);
    const ib = GROUP_ORDER.indexOf(b);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#132218]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="shopping-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full flex flex-col bg-[#fdfbf7] text-[#1f2922] shadow-2xl border-l border-[#ddd2bc]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#1b3022] text-[#fdfbf7] px-5 py-4 flex items-center justify-between gap-3 shrink-0">
          <div>
            <h2 id="shopping-drawer-title" className="font-display text-xl font-bold flex items-center gap-2">
              <ShoppingBasket className="w-5 h-5 text-[#f59e0b]" aria-hidden="true" />
              {t.shoppingTitle}
            </h2>
            <p className="text-xs text-[#c7d6cb] mt-0.5 tabular-nums">
              {items.length === 0
                ? t.shoppingEmptySubtitle
                : t.shoppingProgress(uncheckedCount, checkedCount)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeBtn}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Add Custom Item Form */}
        <form
          onSubmit={handleManualSubmit}
          className="p-4 bg-[#f5f0e6] border-b border-[#e3d9c6] flex gap-2 shrink-0"
        >
          <input
            type="text"
            value={manualInput}
            onChange={(e) => setManualInput(e.target.value)}
            placeholder={t.shoppingInputPlaceholder}
            aria-label={t.shoppingInputAria}
            className="flex-1 min-h-[44px] rounded-xl bg-white border border-[#d6cbb4] px-3.5 text-sm text-[#1f2922] placeholder:text-[#867c6a] focus:border-[#2d5a3c] focus:outline-none"
          />
          <button
            type="submit"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl bg-[#2d5a3c] hover:bg-[#23472f] text-white px-3.5 text-sm font-semibold transition-colors cursor-pointer"
            aria-label={t.shoppingAddBtnAria}
          >
            <Plus className="w-5 h-5" />
          </button>
        </form>

        {/* Scrollable List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">
          {items.length === 0 ? (
            <div className="py-12 px-4 text-center space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-[#f5f0e6] border border-[#e3d9c6] flex items-center justify-center mx-auto text-2xl">
                🛒
              </div>
              <h3 className="font-display text-lg font-bold text-[#1b3022]">
                {t.shoppingEmptyHeading}
              </h3>
              <p className="text-sm text-[#58655b] max-w-xs mx-auto leading-relaxed">
                {t.shoppingEmptyHint}
              </p>
            </div>
          ) : (
            sortedGroups.map(([groupName, groupItems]) => (
              <section key={groupName} className="space-y-1.5">
                <h3 className="text-xs font-bold text-[#665b48] pb-1 border-b border-[#e9e0ce]">
                  {t.shoppingGroups[groupName] || groupName}
                </h3>
                <ul className="divide-y divide-[#f0e9da]">
                  {groupItems.map((item) => {
                    const qty = formatAmount(item.amount);
                    const qtyText = qty ? (item.unit ? `${qty} ${item.unit}` : qty) : '';
                    return (
                      <li
                        key={item.id}
                        className="flex items-center justify-between gap-2 py-1.5"
                      >
                        <button
                          type="button"
                          onClick={() => onToggleItem(item.id)}
                          className="flex-1 min-h-[44px] flex items-center gap-3 text-left py-1 cursor-pointer group"
                        >
                          <span
                            className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                              item.checked
                                ? 'bg-[#2d5a3c] border-[#2d5a3c] text-white'
                                : 'border-[#bfb39a] bg-white group-hover:border-[#2d5a3c]'
                            }`}
                          >
                            {item.checked && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                          </span>
                          <div className="min-w-0">
                            <p
                              className={`text-sm leading-snug tabular-nums ${
                                item.checked
                                  ? 'line-through text-[#8c8270]'
                                  : 'text-[#1f2922] font-medium'
                              }`}
                            >
                              {qtyText && (
                                <span className="font-bold text-[#2d5a3c] mr-1.5">
                                  {qtyText}
                                </span>
                              )}
                              {item.name}
                            </p>
                            {item.sources.length > 0 && (
                              <p className="text-[11px] text-[#7c7260] truncate">
                                {item.sources.join(', ')}
                              </p>
                            )}
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={t.shoppingRemoveAria(item.name)}
                          className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[#948875] hover:text-[#dc2626] hover:bg-[#fee2e2]/50 transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))
          )}
        </div>

        {/* Footer Actions */}
        {items.length > 0 && (
          <div className="p-4 bg-[#f5f0e6] border-t border-[#e3d9c6] space-y-2.5 shrink-0">
            <button
              type="button"
              onClick={handleCopy}
              className={`w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all cursor-pointer shadow-xs ${
                copied
                  ? 'bg-[#1b3022] text-white'
                  : 'bg-[#d97706] hover:bg-[#b45309] active:scale-[0.99] text-white'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>{t.shoppingCopiedBtn}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>{t.shoppingCopyBtn}</span>
                </>
              )}
            </button>

            <div className="flex items-center justify-between gap-2">
              {checkedCount > 0 ? (
                <button
                  type="button"
                  onClick={onClearChecked}
                  className="flex-1 min-h-[42px] rounded-xl bg-white hover:bg-[#ebe3d3] border border-[#ddd2bc] text-xs font-semibold text-[#1b3022] px-3 py-2 transition-colors cursor-pointer"
                >
                  {t.shoppingClearChecked(checkedCount)}
                </button>
              ) : (
                <span />
              )}

              <button
                type="button"
                onClick={onClearAll}
                className="min-h-[42px] rounded-xl bg-white hover:bg-[#fee2e2] border border-[#ddd2bc] hover:border-[#fca5a5] text-xs font-semibold text-[#991b1b] px-3.5 py-2 transition-colors cursor-pointer"
              >
                {t.shoppingClearAll}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
