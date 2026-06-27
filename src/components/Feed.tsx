import { ChevronUp, ChevronDown, Eye, MessageSquare, Star } from 'lucide-react';
import { Avatar } from './Avatar';
import type { Post, FeedTab } from '../types';

interface FeedProps {
    posts: Post[];
    feedTab: FeedTab;
    selectedPost: Post | null;
    onFeedTabChange: (tab: FeedTab) => void;
    onSelectPost: (post: Post) => void;
    onVote: (postId: string, voteType: 'up' | 'down') => void;
}

export function Feed({ posts, feedTab, selectedPost, onFeedTabChange, onSelectPost, onVote }: FeedProps) {
    const sortedPosts = feedTab === 'best' ? [...posts].sort((a, b) => (b.upvotes - b.downvotes) - (a.upvotes - a.downvotes)) : posts;

    return (
        <div className="min-w-0 flex-1 md:w-80 lg:w-96 bg-tg-dark border-r border-tg-border flex flex-col">
            <div className="p-3 md:p-4 border-b border-tg-border">
                <div className="flex gap-2">
                    <button
                        onClick={() => onFeedTabChange('foryou')}
                        className={`flex-1 py-2 rounded-lg font-medium transition-all duration-200 ${feedTab === 'foryou' ? 'bg-tg-accent text-white' : 'text-tg-muted hover:bg-tg-hover'}`}
                    >
                        For You
                    </button>
                    <button
                        onClick={() => onFeedTabChange('best')}
                        className={`flex-1 py-2 rounded-lg font-medium transition-all duration-200 ${feedTab === 'best' ? 'bg-tg-accent text-white' : 'text-tg-muted hover:bg-tg-hover'}`}
                    >
                        Best
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto">
                {sortedPosts.map((post) => (
                    <div
                        key={post.id}
                        onClick={() => onSelectPost(post)}
                        className={`p-4 border-b border-tg-border cursor-pointer transition-all duration-150 ${selectedPost?.id === post.id ? 'bg-tg-hover' : 'hover:bg-tg-hover'}`}
                    >
                        <div className="flex items-center gap-3 mb-2">
                            <Avatar name={post.author} size="md" />
                            <div className="min-w-0 flex-1">
                                <span className="font-medium text-white">{post.author}</span>
                                <span className="text-tg-muted text-sm ml-2">{post.channel}</span>
                            </div>
                            <span className="text-tg-muted text-sm flex-shrink-0">{post.time}</span>
                        </div>

                        <p className="text-white text-sm leading-relaxed line-clamp-3 mb-3">{post.content}</p>

                        <div className="flex items-center gap-4 text-sm">
                            <div className="flex items-center gap-1">
                                <button
                                    onClick={(e) => { e.stopPropagation(); onVote(post.id, 'up'); }}
                                    className={`transition-colors ${post.userVote === 'up' ? 'text-tg-orange' : 'text-tg-muted hover:text-white'}`}
                                >
                                    <ChevronUp size={18} />
                                </button>
                                <span className={`font-medium ${post.userVote === 'up' ? 'text-tg-orange' : post.userVote === 'down' ? 'text-tg-error' : 'text-tg-muted'}`}>
                                    {post.upvotes - post.downvotes}
                                </span>
                                <button
                                    onClick={(e) => { e.stopPropagation(); onVote(post.id, 'down'); }}
                                    className={`transition-colors ${post.userVote === 'down' ? 'text-tg-error' : 'text-tg-muted hover:text-white'}`}
                                >
                                    <ChevronDown size={18} />
                                </button>
                            </div>
                            <div className="flex items-center gap-1 text-tg-muted">
                                <Eye size={16} />
                                <span>{post.views >= 1000 ? `${(post.views / 1000).toFixed(1)}K` : post.views}</span>
                            </div>
                            <div className="flex items-center gap-1 text-tg-muted">
                                <MessageSquare size={16} />
                                <span>{post.replies}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
