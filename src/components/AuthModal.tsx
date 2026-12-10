import React, {useEffect} from 'react';
import {Crown, X} from 'lucide-react';
import {useFirebaseAuth} from '../context/FirebaseAuthContext';
import {useI18n} from '../i18n';
import {AuthForm} from './AuthForm';

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({open, onClose}) => {
  const {t} = useI18n();
  const {user, clearAuthError} = useFirebaseAuth();

  useEffect(() => {
    if (!open) return;
    clearAuthError();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose, clearAuthError]);

  useEffect(() => {
    if (open && user) {
      onClose();
    }
  }, [open, user, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#132218]/75 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md max-h-[92vh] flex flex-col rounded-t-3xl sm:rounded-2xl bg-[#fdfbf7] text-[#1f2922] shadow-2xl border border-[#ddd2bc] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#1b3022] text-[#fdfbf7] px-5 sm:px-6 py-4 flex items-start justify-between gap-3 border-b border-[#d97706]/30">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#fbbf24]">
              <Crown className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Crazy Camper</span>
            </div>
            <h2
              id="auth-modal-title"
              className="font-display text-xl font-bold leading-tight text-[#fdfbf7]"
            >
              {t.authModalTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeBtn}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-5 sm:p-6 space-y-4">
          <p className="text-xs sm:text-sm text-[#4a564d] leading-relaxed">
            {t.authModalSubtitle}
          </p>
          <AuthForm onSuccess={onClose} />
        </div>
      </div>
    </div>
  );
};
