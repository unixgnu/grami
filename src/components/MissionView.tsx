import { ArrowLeft, PlayCircle, CheckCircle, Zap, Clock, User } from 'lucide-react';
import type { Mission } from '../types';

interface MissionViewProps {
    mission: Mission;
    onBack?: () => void;
    onAcceptMission: (missionId: string) => void;
}

const getMissionTypeLabel = (type: Mission['type']) => {
    switch (type) {
        case 'view': return 'Watch & Review';
        case 'poll': return 'Survey';
        case 'reaction': return 'React';
        case 'share': return 'Share';
    }
};

export function MissionView({ mission, onBack, onAcceptMission }: MissionViewProps) {
    return (
        <div className="flex-1 min-w-0 bg-tg-dark flex flex-col">
            <div className="h-14 border-b border-tg-border flex items-center px-4 gap-3">
                {onBack && (
                    <button
                        onClick={onBack}
                        className="lg:hidden p-2 hover:bg-tg-hover rounded-lg text-tg-muted transition-colors"
                    >
                        <ArrowLeft size={20} />
                    </button>
                )}
                <div className={`p-2 rounded-lg ${mission.status === 'completed' ? 'bg-tg-success/20 text-tg-success' : 'bg-tg-accent/20 text-tg-accent'}`}>
                    {getMissionTypeLabel(mission.type)}
                </div>
                <h3 className="text-white font-medium flex-1 truncate">{mission.title}</h3>
            </div>

            <div className="flex-1 overflow-y-auto p-4 md:p-6">
                <div className="bg-tg-card rounded-xl p-4 md:p-6 mb-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                        <div className="flex items-center gap-2">
                            <Zap className="text-tg-orange" size={24} />
                            <span className="text-3xl font-bold text-tg-orange">{mission.reward}</span>
                            <span className="text-tg-muted">points</span>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-sm font-medium ${mission.status === 'completed' ? 'bg-tg-success/20 text-tg-success' : mission.status === 'in_progress' ? 'bg-yellow-500/20 text-yellow-500' : 'bg-tg-accent/20 text-tg-accent'}`}>
                            {mission.status === 'completed' ? 'Completed' : mission.status === 'in_progress' ? 'In Progress' : 'Available'}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center gap-2 text-tg-muted">
                            <Clock size={16} />
                            <span>Deadline: {mission.deadline}</span>
                        </div>
                        <div className="flex items-center gap-2 text-tg-muted">
                            <User size={16} />
                            <span>{mission.participants}/{mission.maxParticipants} participants</span>
                        </div>
                    </div>

                    <div className="mt-4 h-2 bg-tg-border rounded-full overflow-hidden">
                        <div
                            className={`h-full rounded-full transition-all duration-500 ${mission.status === 'completed' ? 'bg-tg-success' : 'bg-tg-accent'}`}
                            style={{ width: `${(mission.participants / mission.maxParticipants) * 100}%` }}
                        />
                    </div>
                </div>

                <div className="mb-6">
                    <h4 className="text-white font-semibold mb-3">Description</h4>
                    <p className="text-tg-muted leading-relaxed">{mission.description}</p>
                </div>

                <div className="mb-6">
                    <h4 className="text-white font-semibold mb-3">Requirements</h4>
                    <ul className="space-y-2 text-tg-muted">
                        <li className="flex items-center gap-2">
                            <CheckCircle size={16} className="text-tg-success flex-shrink-0" />
                            Active account with verified email
                        </li>
                        <li className="flex items-center gap-2">
                            <CheckCircle size={16} className="text-tg-success flex-shrink-0" />
                            Minimum rating of 10
                        </li>
                        <li className="flex items-center gap-2">
                            <CheckCircle size={16} className="text-tg-success flex-shrink-0" />
                            Complete within deadline
                        </li>
                    </ul>
                </div>

                <div className="bg-tg-card rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <div className="flex-1">
                        <p className="text-white font-medium">Estimated time</p>
                        <p className="text-tg-muted text-sm">~5 minutes to complete</p>
                    </div>
                    <div className="text-left sm:text-right">
                        <p className="text-tg-orange font-bold">{mission.reward} pts</p>
                        <p className="text-tg-muted text-sm">reward</p>
                    </div>
                </div>
            </div>

            <div className="p-3 md:p-4 border-t border-tg-border">
                {mission.status === 'available' ? (
                    <button
                        onClick={() => onAcceptMission(mission.id)}
                        className="w-full py-3 rounded-xl bg-tg-orange text-white font-semibold hover:bg-tg-orange/90 transition-all duration-200 flex items-center justify-center gap-2"
                    >
                        <PlayCircle size={20} />
                        Accept Mission
                    </button>
                ) : mission.status === 'in_progress' ? (
                    <button className="w-full py-3 rounded-xl bg-tg-accent text-white font-semibold hover:bg-tg-accent/90 transition-all duration-200 flex items-center justify-center gap-2">
                        <CheckCircle size={20} />
                        Mark as Complete
                    </button>
                ) : (
                    <div className="w-full py-3 rounded-xl bg-tg-success/20 text-tg-success font-semibold text-center flex items-center justify-center gap-2">
                        <CheckCircle size={20} />
                        Mission Completed
                    </div>
                )}
            </div>
        </div>
    );
}
