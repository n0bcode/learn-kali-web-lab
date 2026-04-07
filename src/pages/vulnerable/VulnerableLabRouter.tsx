import { ArrowLeft, ShieldAlert } from 'lucide-react';
import type { PageType } from '../../App';
import { SQLiLogin } from './SQLiLogin';
import { SQLiSearch } from './SQLiSearch';
import { CmdiPing } from './CmdiPing';
import { LfiRead } from './LfiRead';
import { XssGuestbook } from './XssGuestbook';
import { ContainerOrchestrator } from './ContainerOrchestrator';
import { SsrfPreview } from './SsrfPreview';

interface Props {
    labId: string;
    navigate: (page: PageType) => void;
}

export function VulnerableLabRouter({ labId, navigate }: Props) {
    const renderLab = () => {
        switch (labId) {
            case 'sqli-lab-1':
            case 'sqli-lab-2':
            case 'sqli-lab-3':
                // For simplicity, let's route some SQLi labs to login, some to search
                return labId === 'sqli-lab-1' ? <SQLiSearch /> : <SQLiLogin />;
            case 'cmdi-lab-1':
            case 'cmdi-lab-2':
                return <CmdiPing />;
            case 'lfi-lab-1':
                return <LfiRead />;
            case 'xss-lab-1':
            case 'xss-lab-2':
                return <XssGuestbook />;
            case 'ssrf-lab-1':
                return <SsrfPreview />;
            case 'docker-orchestrator':
                return <ContainerOrchestrator />;
            default:
                return (
                    <div className="flex flex-col items-center justify-center p-12 text-gray-400">
                        <ShieldAlert size={48} className="text-yellow-500 mb-4" />
                        <h2 className="text-xl font-bold text-white mb-2">Lab Environment Not Ready</h2>
                        <p>This vulnerable target is currently under construction.</p>
                    </div>
                );
        }
    };

    return (
        <div className="p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6 pb-20 lg:pb-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-4 sm:mb-6">
                <button
                    onClick={() => navigate({ type: 'labs' })}
                    className="p-2.5 rounded-xl bg-gray-800/50 text-gray-400 hover:text-white hover:bg-gray-800 transition-all shrink-0"
                >
                    <ArrowLeft size={18} />
                </button>
                <div>
                    <h1 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                        <ShieldAlert className="text-red-500 shrink-0" /> Vulnerable Target Environment
                    </h1>
                    <p className="text-xs sm:text-sm text-red-400 font-mono">WARNING: INTENTIONALLY VULNERABLE</p>
                </div>
            </div>

            {/* Lab Container */}
            <div className="bg-[#111827] border border-red-900/50 rounded-xl p-4 sm:p-6 relative overflow-hidden">
                {/* Warning Banner */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 to-red-400"></div>
                {renderLab()}
            </div>
        </div>
    );
}
