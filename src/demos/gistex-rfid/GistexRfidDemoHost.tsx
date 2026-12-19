import React, { useEffect, useRef, useState } from 'react';
import ReactDOM from 'react-dom/client';
import { useNavigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ArrowLeft, Factory } from 'lucide-react';
import ErrorBoundary from './components/ErrorBoundary';
import GistexApp from './App';
import { installGistexMockFetch } from './mock/installMockFetch';
import { setMockBranch, getMockBranch, type GistexEnv } from './mock/mockData';
import { setBackendEnvironment } from './config/api';
import { getSessionValidUntil } from './utils/sessionAuth';

const BRANCHES: Array<{ id: GistexEnv; label: string }> = [
  { id: 'CLN', label: 'CLN' },
  { id: 'MJL', label: 'MJL' },
  { id: 'MJL2', label: 'MJL2' },
];

function seedDemoSession() {
  try {
    if (!localStorage.getItem('isLoggedIn') || !localStorage.getItem('user')) {
      localStorage.setItem(
        'user',
        JSON.stringify({
          nik: '11111111',
          name: 'RUSDI FADLI NURYUDA',
          bagian: 'ROBOTIC',
          jabatan: 'SYSTEM ARCHITECT',
          role: 'admin',
          rfid_user: '11111111',
          line: '1',
        })
      );
      localStorage.setItem('isLoggedIn', 'true');
    }
    localStorage.setItem('sessionValidUntil', getSessionValidUntil());
  } catch {
    // ignore storage errors
  }
}

export default function GistexRfidDemoHost() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const queryClientRef = useRef<QueryClient | null>(null);
  const navigate = useNavigate();
  const [branch, setBranch] = useState<GistexEnv>(getMockBranch());

  useEffect(() => {
    seedDemoSession();
    setBackendEnvironment(getMockBranch());
    const restoreFetch = installGistexMockFetch();

    const queryClient = new QueryClient({
      defaultOptions: {
        queries: {
          refetchOnWindowFocus: false,
          refetchOnMount: true,
          refetchOnReconnect: false,
          retry: 1,
          staleTime: 30_000,
          gcTime: 10 * 60_000,
          throwOnError: false,
        },
        mutations: {
          throwOnError: false,
          retry: 0,
        },
      },
    });
    queryClientRef.current = queryClient;

    let root: ReactDOM.Root | null = null;
    let mountNode: HTMLDivElement | null = null;
    if (containerRef.current) {
      mountNode = document.createElement('div');
      mountNode.className = 'w-full h-full';
      containerRef.current.appendChild(mountNode);
      root = ReactDOM.createRoot(mountNode);
      root.render(
        <ErrorBoundary>
          <QueryClientProvider client={queryClient}>
            <GistexApp />
          </QueryClientProvider>
        </ErrorBoundary>
      );
    }

    return () => {
      const rootToUnmount = root;
      const nodeToRemove = mountNode;
      setTimeout(() => {
        rootToUnmount?.unmount();
        nodeToRemove?.remove();
      }, 0);
      restoreFetch();
      queryClient.clear();
    };
  }, []);

  const handleBranchSwitch = (env: GistexEnv) => {
    setMockBranch(env);
    setBackendEnvironment(env);
    setBranch(env);
    queryClientRef.current?.invalidateQueries();
    window.dispatchEvent(new Event('supervisorUpdated'));
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-slate-50">
      {/* Isolated Gistex Monitoring System Root */}
      <div ref={containerRef} className="w-full h-full" />

      {/* Floating Portfolio Demo Control Bar (positioned above footer) */}
      <div className="fixed bottom-12 right-4 z-[9999] flex flex-wrap items-center gap-2 rounded-xl bg-[#090A0F]/95 border border-white/15 px-3 py-2 shadow-2xl backdrop-blur-md text-xs text-[#F4F4F6]">
        <div className="flex items-center gap-1.5 pr-2 border-r border-white/15">
          <Factory className="w-3.5 h-3.5 text-[#F59E0B]" />
          <span className="font-mono text-[11px] text-[#B4B9C7]">
            Branch Dummy:
          </span>
          <div className="flex items-center gap-1">
            {BRANCHES.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => handleBranchSwitch(b.id)}
                className={`px-2 py-1 rounded-md font-mono text-[11px] font-semibold transition-colors ${
                  branch === b.id
                    ? 'bg-[#F59E0B] text-[#090A0F]'
                    : 'bg-white/10 text-[#F4F4F6] hover:bg-white/20'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate('/project/gistex-rfid-monitoring')}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-[#F4F4F6] font-medium transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-[#F59E0B]" />
          <span>Kembali ke Portofolio</span>
        </button>
      </div>
    </div>
  );
}
