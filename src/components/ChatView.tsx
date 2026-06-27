import { useState } from 'react';
import { ArrowLeft, MoreHorizontal, Send, ChevronUp, ChevronDown } from 'lucide-react';
import { Avatar } from './Avatar';
import type { Chat, Message } from '../types';

interface ChatViewProps {
    chat: Chat;
    messages: Message[];
    onBack?: () => void;
    onMessageVote: (messageId: string, voteType: 'up' | 'down') => void;
}

export function ChatView({ chat, messages, onBack, onMessageVote }: ChatViewProps) {
    const [messageInput, setMessageInput] = useState('');

    const handleSend = () => {
        if (messageInput.trim()) {
            setMessageInput('');
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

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
                <Avatar name={chat.name} size="md" online={chat.online} />
                <div className="flex-1 min-w-0">
                    <h3 className="text-white font-medium truncate">{chat.name}</h3>
                    <p className="text-tg-muted text-sm">{chat.online ? 'Online' : 'Last seen recently'}</p>
                </div>
                <button className="p-2 hover:bg-tg-hover rounded-lg text-tg-muted transition-colors">
                    <MoreHorizontal size={20} />
                </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-xs md:max-w-md ${msg.sender === 'me' ? 'bg-tg-accent text-white' : 'bg-tg-card text-white'} rounded-2xl px-4 py-2.5 ${msg.sender === 'me' ? 'rounded-br-sm' : 'rounded-bl-sm'}`}>
                            <p className="break-words">{msg.text}</p>
                            <div className="flex items-center justify-end gap-2 mt-1">
                                <span className="text-xs opacity-70">{msg.time}</span>
                                {(msg.upvotes > 0 || msg.downvotes > 0 || msg.sender === 'other') && (
                                    <div className="flex items-center gap-0.5">
                                        <button
                                            onClick={() => onMessageVote(msg.id, 'up')}
                                            className={`p-0.5 rounded transition-colors ${msg.userVote === 'up' ? 'text-tg-orange' : 'text-white/50 hover:text-white'}`}
                                        >
                                            <ChevronUp size={12} />
                                        </button>
                                        <span className="text-xs">{msg.upvotes - msg.downvotes}</span>
                                        <button
                                            onClick={() => onMessageVote(msg.id, 'down')}
                                            className={`p-0.5 rounded transition-colors ${msg.userVote === 'down' ? 'text-tg-error' : 'text-white/50 hover:text-white'}`}
                                        >
                                            <ChevronDown size={12} />
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="p-3 md:p-4 border-t border-tg-border">
                <div className="flex items-center gap-2 md:gap-3 bg-tg-card rounded-xl px-4 py-2">
                    <input
                        type="text"
                        value={messageInput}
                        onChange={(e) => setMessageInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Message..."
                        className="flex-1 bg-transparent text-white placeholder-tg-muted outline-none min-w-0"
                    />
                    <button
                        onClick={handleSend}
                        disabled={!messageInput.trim()}
                        className={`p-2 rounded-lg transition-all duration-200 ${messageInput.trim() ? 'bg-tg-accent text-white hover:bg-tg-accent/90' : 'text-tg-muted cursor-not-allowed'}`}
                    >
                        <Send size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
}
