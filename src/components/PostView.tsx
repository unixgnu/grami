import { ArrowLeft, ChevronUp, ChevronDown, Heart, Repeat2, MessageSquare, Eye, MoreHorizontal, Star } from 'lucide-react';
import { Avatar } from './Avatar';
import type { Post } from '../types';

interface PostViewProps {
    post: Post;
    onBack?: () => void;
    onVote: (postId: string, voteType: 'up' | 'down') => void;
    onLike: (postId: string) => void;
}

export function PostView({ post, onBack, onVote, onLike }: PostViewProps) {
    const getAvatarStyle = (name: string): string => {
        const gradients = [
            'linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)',
            'linear-gradient(135deg, #4FACFE 0%, #00F2FE 100%)',
            'linear-gradient(135deg, #43E97B 0%, #38F9D7 100%)',
            'linear-gradient(135deg, #667EEA 0%, #764BA2 100%)',
            'linear-gradient(135deg, #F093FB 0%, #F5576C 100%)',
        ];
        const index = name.charCodeAt(0) % gradients.length;
        return gradients[index];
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
                <Avatar name={post.author} size="md" />
                <div className="flex-1 min-w-0">
                    <h3 className="text-white font-medium truncate">{post.author}</h3>
                    <p className="text-tg-muted text-sm">{post.channel}</p>
                </div>
                <button className="p-2 hover:bg-tg-hover rounded-lg text-tg-muted transition-colors">
                    <MoreHorizontal size={20} />
                </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 md:p-6">
                <p className="text-white text-base md:text-lg leading-relaxed mb-6">{post.content}</p>

                <div className="flex items-center gap-4 md:gap-6 pb-4 border-b border-tg-border">
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => onVote(post.id, 'up')}
                            className={`p-2 rounded-lg transition-all duration-200 ${post.userVote === 'up' ? 'bg-tg-orange/20 text-tg-orange' : 'hover:bg-tg-hover text-tg-muted'}`}
                        >
                            <ChevronUp size={24} />
                        </button>
                        <span className={`text-xl font-bold ${post.userVote === 'up' ? 'text-tg-orange' : post.userVote === 'down' ? 'text-tg-error' : 'text-white'}`}>
                            {post.upvotes - post.downvotes}
                        </span>
                        <button
                            onClick={() => onVote(post.id, 'down')}
                            className={`p-2 rounded-lg transition-all duration-200 ${post.userVote === 'down' ? 'bg-tg-error/20 text-tg-error' : 'hover:bg-tg-hover text-tg-muted'}`}
                        >
                            <ChevronDown size={24} />
                        </button>
                    </div>

                    <button
                        onClick={() => onLike(post.id)}
                        className={`flex items-center gap-2 px-3 md:px-4 py-2 rounded-lg transition-all duration-200 ${post.liked ? 'bg-red-500/20 text-red-500' : 'hover:bg-tg-hover text-tg-muted'}`}
                    >
                        <Heart size={20} fill={post.liked ? 'currentColor' : 'none'} />
                    </button>

                    <button className="flex items-center gap-2 px-3 md:px-4 py-2 rounded-lg hover:bg-tg-hover text-tg-muted transition-all duration-200">
                        <Repeat2 size={20} />
                        <span className="hidden sm:inline">{post.reposts}</span>
                    </button>

                    <button className="flex items-center gap-2 px-3 md:px-4 py-2 rounded-lg hover:bg-tg-hover text-tg-muted transition-all duration-200">
                        <MessageSquare size={20} />
                        <span className="hidden sm:inline">{post.replies}</span>
                    </button>
                </div>

                <div className="flex items-center gap-4 text-tg-muted text-sm mb-6">
                    <div className="flex items-center gap-1">
                        <Eye size={16} />
                        <span>{post.views.toLocaleString()} views</span>
                    </div>
                    <span>{post.time} ago</span>
                </div>

                <div className="space-y-4">
                    <h4 className="text-white font-semibold">Comments</h4>
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="bg-tg-card rounded-lg p-4">
                            <div className="flex items-center gap-2 mb-2">
                                <div
                                    className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold text-white"
                                    style={{ background: getAvatarStyle(`User ${i}`) }}
                                >
                                    {String.fromCharCode(65 + i)}
                                </div>
                                <span className="text-white font-medium">User {i}</span>
                                <span className="text-tg-muted text-sm">2h ago</span>
                                <span className="text-tg-muted text-sm ml-auto flex items-center gap-1">
                                    <Star className="text-yellow-500" size={12} />
                                    {42 + i * 10}
                                </span>
                            </div>
                            <p className="text-white text-sm">This is a comment on the post. Great content! The voting system works really well for surfacing quality.</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
