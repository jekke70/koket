import React from 'react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {hasError: false};
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return {hasError: true};
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('Campingköket runtime error:', error, info.componentStack);
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleResetAndReload = async () => {
    try {
      if ('serviceWorker' in navigator) {
        const registrations = await navigator.serviceWorker.getRegistrations();
        await Promise.all(registrations.map((reg) => reg.unregister()));
      }
      if ('caches' in window) {
        const cacheNames = await window.caches.keys();
        await Promise.all(cacheNames.map((name) => window.caches.delete(name)));
      }
    } catch {
      // Ignore cleanup errors
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#f5f0e6] text-[#1f2922] flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-[#fdfbf7] border border-[#ddd2bc] shadow-xl overflow-hidden">
            <div className="bg-[#1b3022] text-[#fdfbf7] px-6 py-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#fbbf24]">
                Crazy Camper
              </p>
              <h1 className="font-display text-xl font-bold mt-0.5">
                🍳 Campingköket behövde laddas om
              </h1>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-sm text-[#4a564d] leading-relaxed">
                Något oväntat inträffade vid inläsningen. Dina sparade recept och din inköpslista
                påverkas inte när du laddar om sidan.
              </p>
              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={this.handleReload}
                  className="w-full min-h-[46px] rounded-xl bg-[#2d5a3c] hover:bg-[#23472f] text-white px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer"
                >
                  Ladda om appen
                </button>
                <button
                  type="button"
                  onClick={this.handleResetAndReload}
                  className="w-full min-h-[44px] rounded-xl bg-[#ebe3d3] hover:bg-[#dfd4be] text-[#1b3022] px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
                >
                  Rensa offline-cache och ladda om
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
