export type Tab = 'chats' | 'feed' | 'missions' | 'settings';

export interface Chat {
    id: string;
    name: string;
    avatar: string;
    lastMessage: string;
    time: string;
    unread: number;
    online: boolean;
    isChannel?: boolean;
}

export interface Post {
    id: string;
    author: string;
    avatar: string;
    channel: string;
    content: string;
    upvotes: number;
    downvotes: number;
    views: number;
    reposts: number;
    replies: number;
    time: string;
    userVote: 'up' | 'down' | null;
    liked: boolean;
}

export type MissionType = 'view' | 'poll' | 'reaction' | 'share';
export type MissionStatus = 'available' | 'in_progress' | 'completed';

export interface Mission {
    id: string;
    title: string;
    description: string;
    reward: number;
    participants: number;
    maxParticipants: number;
    deadline: string;
    type: MissionType;
    status: MissionStatus;
}

export interface Message {
    id: string;
    sender: 'me' | 'other';
    text: string;
    time: string;
    upvotes: number;
    downvotes: number;
    userVote: 'up' | 'down' | null;
}

export interface ProfileStats {
    rating: number;
    points: number;
    missionsCompleted: number;
    rank: string;
}

export type FeedTab = 'foryou' | 'best';
export type MissionTab = 'available' | 'my';
