import { Trophy, Zap, Clock, User, Eye, CheckCircle, Heart, Repeat2 } from 'lucide-react';
import type { Mission, MissionTab, ProfileStats } from '../types';

interface MissionListProps {
    missions: Mission[];
    profileStats: ProfileStats;
    missionTab: MissionTab;
    selectedMission: Mission | null;
    onMissionTabChange: (tab: MissionTab) => void;
    onSelectMission: (mission: Mission) => void;
}

const getMissionIcon = (type: Mission['type']) => {
    switch (type) {
        case 'view': return <Eye size={16} />;
        case 'poll': return <CheckCircle size={16} />;
        case 'reaction': return <Heart size={16} />;
        case 'share': return <Repeat2 size={16} />;
    }
};

export function MissionList({ missions, profileStats, missionTab, selectedMission, onMissionTabChange, onSelectMission }: MissionListProps) {
    const filteredMissions = missionTab === 'available'
        ? missions.filter((m) => m.status === 'available')
        : missions.filter((m) => m.status === 'in_progress' || m.status === 'completed');

    return (
        <div className="min-w-0 flex-1 md:w-80 lg:w-96 bg-tg-dark border-r border-tg-border flex flex-col">
            <div className="p-3 md:p-4 border-b border-tg-border">
                <div className="flex gap-2 mb-4">
                    <button
                        onClick={() => onMissionTabChange('available')}
                        className={`flex-1 py-2 rounded-lg font-medium text-sm md:text-base transition-all duration-200 ${missionTab === 'available' ? 'bg-tg-accent text-white' : 'text-tg-muted hover:bg-tg-hover'}`}
                    >
                        Available
                    </button>
                    <button
                        onClick={() => onMissionTabChange('my')}
                        className={`flex-1 py-2 rounded-lg font-medium text-sm md:text-base transition-all duration-200 ${missionTab === 'my' ? 'bg-tg-accent text-white' : 'text-tg-muted hover:bg-tg-hover'}`}
                    >
                        My Missions
                    </button>
                </div>

                <div className="bg-tg-card rounded-lg p-3 flex items-center justify-between">
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                        <Trophy className="text-yellow-500 flex-shrink-0" size={20} />
                        <div className="min-w-0">
                            <p className="text-white text-sm font-medium">Rating: {profileStats.rating}</p>
                            <p className="text-tg-muted text-xs truncate">{profileStats.missionsCompleted} missions completed</p>
                        </div>
                    </div>
                    <div className="text-right flex-shrink-0 ml-2">
                        <p className="text-tg-orange font-bold">{profileStats.points} pts</p>
                        <p className="text-tg-muted text-xs">{profileStats.rank}</p>
                    </div>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto">
                {filteredMissions.length === 0 ? (
                    <div className="p-4 text-center text-tg-muted">
                        <p>No missions {missionTab === 'available' ? 'available' : 'in progress'}</p>
                    </div>
                ) : (
                    filteredMissions.map((mission) => (
                        <div
                            key={mission.id}
                            onClick={() => onSelectMission(mission)}
                            className={`p-4 border-b border-tg-border cursor-pointer transition-all duration-150 ${selectedMission?.id === mission.id ? 'bg-tg-hover' : 'hover:bg-tg-hover'}`}
                        >
                            <div className="flex items-start gap-3">
                                <div className={`p-2 rounded-lg flex-shrink-0 ${mission.status === 'completed' ? 'bg-tg-success/20 text-tg-success' : 'bg-tg-accent/20 text-tg-accent'}`}>
                                    {getMissionIcon(mission.type)}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="text-white font-medium truncate">{mission.title}</h3>
                                    <p className="text-tg-muted text-sm mt-1 line-clamp-2">{mission.description}</p>

                                    <div className="flex flex-wrap items-center gap-3 mt-3">
                                        <div className="flex items-center gap-1 text-tg-orange">
                                            <Zap size={14} />
                                            <span className="font-semibold">{mission.reward} pts</span>
                                        </div>
                                        <div className="flex items-center gap-1 text-tg-muted text-sm">
                                            <Clock size={14} />
                                            <span>{mission.deadline}</span>
                                        </div>
                                        <div className="flex items-center gap-1 text-tg-muted text-sm">
                                            <User size={14} />
                                            <span>{mission.participants}/{mission.maxParticipants}</span>
                                        </div>
                                    </div>

                                    <div className="mt-2 h-1.5 bg-tg-card rounded-full overflow-hidden">
                                        <div
                                            className={`h-full rounded-full transition-all duration-500 ${mission.status === 'completed' ? 'bg-tg-success' : 'bg-tg-accent'}`}
                                            style={{ width: `${(mission.participants / mission.maxParticipants) * 100}%` }}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
