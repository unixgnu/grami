import { Search } from 'lucide-react';
import { Avatar } from './Avatar';
import type { Chat } from '../types';

interface ChatListProps {
    chats: Chat[];
    selectedChat: Chat | null;
    onSelectChat: (chat: Chat) => void;
}

export function ChatList({ chats, selectedChat, onSelectChat }: ChatListProps) {
    return (
        <div className="min-w-0 flex-1 md:w-80 lg:w-96 bg-tg-dark border-r border-tg-border flex flex-col">
            <div className="p-3 md:p-4 border-b border-tg-border">
                <div className="relative">
                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-tg-muted" />
                    <input
                        type="text"
                        placeholder="Search chats..."
                        className="w-full bg-tg-card rounded-lg pl-10 pr-4 py-2.5 text-white placeholder-tg-muted border border-transparent focus:border-tg-accent outline-none transition-all duration-200"
                    />
                </div>
            </div>

            <div className="flex-1 overflow-y-auto">
                {chats.map((chat, index) => (
                    <div
                        key={chat.id}
                        onClick={() => onSelectChat(chat)}
                        className={`p-3 cursor-pointer transition-all duration-150 flex items-center gap-3 ${selectedChat?.id === chat.id ? 'bg-tg-hover' : 'hover:bg-tg-hover'} ${index === chats.length - 1 ? '' : 'border-b border-tg-border/50'}`}
                    >
                        <Avatar name={chat.name} size="lg" online={chat.online} />
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <span className="font-medium text-white truncate">{chat.name}</span>
                                    {chat.isChannel && <span className="text-xs text-tg-muted bg-tg-card px-1.5 py-0.5 rounded">CH</span>}
                                </div>
                                <span className="text-xs text-tg-muted flex-shrink-0">{chat.time}</span>
                            </div>
                            <div className="flex items-center justify-between mt-1">
                                <p className="text-sm text-tg-muted truncate">{chat.lastMessage}</p>
                                {chat.unread > 0 && (
                                    <span className="bg-tg-accent text-white text-xs rounded-full px-2 py-0.5 min-w-[20px] text-center flex-shrink-0 ml-2">
                                        {chat.unread}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
