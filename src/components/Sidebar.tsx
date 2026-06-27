import { MessageCircle, Rss, Target, Settings } from 'lucide-react';
import type { Tab } from '../types';

interface SidebarProps {
    activeTab: Tab;
    onTabChange: (tab: Tab) => void;
}

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
    return (
        <div className="min-w-14 w-14 md:w-16 bg-tg-dark border-r border-tg-border flex flex-col items-center py-4">
            <div className="text-tg-accent font-bold text-xl md:text-2xl mb-8">TG</div>

            <div className="flex flex-col gap-2 flex-1">
                <button
                    onClick={() => onTabChange('chats')}
                    className={`p-2 md:p-3 rounded-lg transition-all duration-200 ${activeTab === 'chats' ? 'bg-tg-accent text-white' : 'text-tg-muted hover:bg-tg-hover hover:text-white'}`}
                    title="Chats"
                >
                    <MessageCircle size={22} />
                </button>
                <button
                    onClick={() => onTabChange('feed')}
                    className={`p-2 md:p-3 rounded-lg transition-all duration-200 ${activeTab === 'feed' ? 'bg-tg-accent text-white' : 'text-tg-muted hover:bg-tg-hover hover:text-white'}`}
                    title="Feed"
                >
                    <Rss size={22} />
                </button>
                <button
                    onClick={() => onTabChange('missions')}
                    className={`p-2 md:p-3 rounded-lg transition-all duration-200 ${activeTab === 'missions' ? 'bg-tg-accent text-white' : 'text-tg-muted hover:bg-tg-hover hover:text-white'}`}
                    title="Missions"
                >
                    <Target size={22} />
                </button>
                <button
                    onClick={() => onTabChange('settings')}
                    className={`p-2 md:p-3 rounded-lg transition-all duration-200 ${activeTab === 'settings' ? 'bg-tg-accent text-white' : 'text-tg-muted hover:bg-tg-hover hover:text-white'}`}
                    title="Settings"
                >
                    <Settings size={22} />
                </button>
            </div>

            <div className="mt-auto">
                <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-tg-card flex items-center justify-center text-tg-accent font-semibold hover:ring-2 hover:ring-tg-accent cursor-pointer transition-all duration-200">
                    U
                </div>
            </div>
        </div>
    );
}
