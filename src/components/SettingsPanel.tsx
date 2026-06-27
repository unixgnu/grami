import { User, Bell, Lock, Palette, Target, HelpCircle, LogOut, Star } from 'lucide-react';
import { Avatar } from './Avatar';
import type { ProfileStats } from '../types';

interface SettingsProps {
    profileStats: ProfileStats;
}

export function SettingsPanel({ profileStats }: SettingsProps) {
    const settingsItems = [
        { icon: <User size={20} />, label: 'Account', desc: 'Privacy, security, account info' },
        { icon: <Bell size={20} />, label: 'Notifications', desc: 'Messages, groups, channels' },
        { icon: <Lock size={20} />, label: 'Privacy', desc: 'Blocked users, sessions' },
        { icon: <Palette size={20} />, label: 'Appearance', desc: 'Theme, chat background' },
        { icon: <Target size={20} />, label: 'Mission Settings', desc: 'Preferences, notifications' },
        { icon: <HelpCircle size={20} />, label: 'Help', desc: 'FAQ, support, contact' },
    ];

    return (
        <>
            <div className="min-w-0 flex-1 md:w-80 lg:w-96 bg-tg-dark border-r border-tg-border flex flex-col">
                <div className="p-3 md:p-4 border-b border-tg-border">
                    <h2 className="text-white text-lg font-semibold">Settings</h2>
                </div>

                <div className="flex-1 overflow-y-auto">
                    <div className="p-4 flex items-center gap-4">
                        <Avatar name="User" size="xl" />
                        <div className="min-w-0 flex-1">
                            <h3 className="text-white font-semibold text-lg truncate">User Name</h3>
                            <p className="text-tg-muted truncate">@username</p>
                            <div className="flex items-center gap-2 mt-1">
                                <Star className="text-yellow-500" size={14} />
                                <span className="text-sm text-white">{profileStats.rating} Rating</span>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-tg-border">
                        {settingsItems.map((item, i) => (
                            <div
                                key={i}
                                className="p-4 hover:bg-tg-hover cursor-pointer transition-all duration-150 flex items-center gap-4"
                            >
                                <div className="text-tg-muted flex-shrink-0">{item.icon}</div>
                                <div className="min-w-0 flex-1">
                                    <p className="text-white">{item.label}</p>
                                    <p className="text-tg-muted text-sm truncate">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="border-t border-tg-border p-4">
                        <button className="w-full flex items-center gap-3 text-tg-error hover:bg-tg-error/10 p-3 rounded-lg transition-all duration-200">
                            <LogOut size={20} />
                            <span>Log Out</span>
                        </button>
                    </div>
                </div>
            </div>

            <div className="hidden lg:flex flex-1 min-w-0 bg-tg-dark items-center justify-center">
                <div className="text-center p-6">
                    <Avatar name="User" size="xl" />
                    <h3 className="text-white text-xl font-semibold mt-4 mb-2">User Name</h3>
                    <p className="text-tg-muted mb-6">@username</p>
                    <div className="flex items-center justify-center gap-8">
                        <div className="text-center">
                            <p className="text-2xl font-bold text-tg-orange">{profileStats.points}</p>
                            <p className="text-tg-muted text-sm">Points</p>
                        </div>
                        <div className="text-center">
                            <p className="text-2xl font-bold text-white">{profileStats.rating}</p>
                            <p className="text-tg-muted text-sm">Rating</p>
                        </div>
                        <div className="text-center">
                            <p className="text-2xl font-bold text-tg-accent">{profileStats.missionsCompleted}</p>
                            <p className="text-tg-muted text-sm">Missions</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
