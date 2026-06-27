import { useState, useEffect } from 'react';
import {
  MessageCircle,
  Rss,
  Target,
  Settings,
  Search,
  Send,
  ChevronUp,
  ChevronDown,
  Heart,
  Repeat2,
  MessageSquare,
  Eye,
  Clock,
  Trophy,
  Zap,
  CheckCircle,
  PlayCircle,
  Star,
  User,
  Bell,
  Lock,
  Palette,
  HelpCircle,
  LogOut,
  Plus,
  MoreHorizontal,
  ArrowLeft,
} from 'lucide-react';

type Tab = 'chats' | 'feed' | 'missions' | 'settings';

interface Chat {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  isChannel?: boolean;
}

interface Post {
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

interface Mission {
  id: string;
  title: string;
  description: string;
  reward: number;
  participants: number;
  maxParticipants: number;
  deadline: string;
  type: 'view' | 'poll' | 'reaction' | 'share';
  status: 'available' | 'in_progress' | 'completed';
}

interface Message {
  id: string;
  sender: 'me' | 'other';
  text: string;
  time: string;
  upvotes: number;
  downvotes: number;
  userVote: 'up' | 'down' | null;
}

const initialChats: Chat[] = [
  { id: '1', name: 'Crypto News', avatar: '', lastMessage: 'Bitcoin reaches new all-time high...', time: '12:34', unread: 5, online: true, isChannel: true },
  { id: '2', name: 'Tech Insider', avatar: '', lastMessage: 'Apple announces new product line', time: '11:20', unread: 0, online: false, isChannel: true },
  { id: '3', name: 'Alexander', avatar: '', lastMessage: 'Hey, did you see the mission?', time: '10:45', unread: 2, online: true },
  { id: '4', name: 'Design Team', avatar: '', lastMessage: 'Maria: Updated the mockups', time: '09:30', unread: 12, online: false },
  { id: '5', name: 'Startup Hub', avatar: '', lastMessage: 'New funding opportunities', time: 'Yesterday', unread: 0, online: true, isChannel: true },
  { id: '6', name: 'Elena', avatar: '', lastMessage: 'Thanks for the help!', time: 'Yesterday', unread: 0, online: false },
  { id: '7', name: 'AI Research', avatar: '', lastMessage: 'Latest papers on transformers', time: 'Mon', unread: 3, online: true, isChannel: true },
];

const initialPosts: Post[] = [
  {
    id: '1',
    author: 'Crypto News',
    avatar: '',
    channel: '@cryptonews',
    content: 'Breaking: Major institutional investors entering the crypto market. This could be the beginning of a new cycle. What are your thoughts?',
    upvotes: 1247,
    downvotes: 23,
    views: 15420,
    reposts: 89,
    replies: 156,
    time: '2h',
    userVote: null,
    liked: false,
  },
  {
    id: '2',
    author: 'Tech Insider',
    avatar: '',
    channel: '@techinsider',
    content: 'Just published: A deep dive into the future of AI assistants. The race is heating up between major tech companies.',
    upvotes: 892,
    downvotes: 15,
    views: 8934,
    reposts: 67,
    replies: 89,
    time: '3h',
    userVote: 'up',
    liked: true,
  },
  {
    id: '3',
    author: 'Startup Hub',
    avatar: '',
    channel: '@startuphub',
    content: '10 lessons from building a company from 0 to $1M ARR. Thread:',
    upvotes: 2341,
    downvotes: 34,
    views: 34210,
    reposts: 234,
    replies: 312,
    time: '5h',
    userVote: null,
    liked: false,
  },
  {
    id: '4',
    author: 'Design Daily',
    avatar: '',
    channel: '@designdaily',
    content: 'Minimalism in UI design is not about removing elements. Its about meaning. Every pixel should have a purpose.',
    upvotes: 567,
    downvotes: 8,
    views: 4521,
    reposts: 45,
    replies: 67,
    time: '6h',
    userVote: 'down',
    liked: false,
  },
];

const initialMissions: Mission[] = [
  {
    id: '1',
    title: 'Evaluate AI Article',
    description: 'Read and rate the quality of a new article about machine learning trends. Provide your honest feedback.',
    reward: 50,
    participants: 234,
    maxParticipants: 500,
    deadline: '2 days',
    type: 'poll',
    status: 'available',
  },
  {
    id: '2',
    title: 'Watch Product Video',
    description: 'Watch a 3-minute video review of a new tech product. Answer 2 quick questions after.',
    reward: 25,
    participants: 1205,
    maxParticipants: 2000,
    deadline: '5 days',
    type: 'view',
    status: 'available',
  },
  {
    id: '3',
    title: 'React to Community Post',
    description: 'Share your reaction to a community post about sustainable tech. Help surface quality content.',
    reward: 10,
    participants: 3421,
    maxParticipants: 5000,
    deadline: '1 week',
    type: 'reaction',
    status: 'available',
  },
  {
    id: '4',
    title: 'Share Tech Update',
    description: 'Share an interesting tech update with your network. Help spread valuable information.',
    reward: 30,
    participants: 567,
    maxParticipants: 1000,
    deadline: '3 days',
    type: 'share',
    status: 'in_progress',
  },
];

const chatMessages: Message[] = [
  { id: '1', sender: 'other', text: 'Hey! Have you seen the new mission system?', time: '10:30', upvotes: 3, downvotes: 0, userVote: null },
  { id: '2', sender: 'me', text: 'Yes! Just completed my first one. Got 50 points!', time: '10:32', upvotes: 0, downvotes: 0, userVote: null },
  { id: '3', sender: 'other', text: 'Nice! Which one did you take?', time: '10:33', upvotes: 1, downvotes: 0, userVote: 'up' },
  { id: '4', sender: 'me', text: 'The AI article evaluation. Super straightforward!', time: '10:35', upvotes: 2, downvotes: 0, userVote: null },
  { id: '5', sender: 'other', text: 'I should try that one too. My rating is only 42, need to level up!', time: '10:36', upvotes: 0, downvotes: 0, userVote: null },
];

const profileStats = {
  rating: 127,
  points: 2450,
  missionsCompleted: 34,
  rank: 'Gold',
};

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('feed');
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [selectedMission, setSelectedMission] = useState<Mission | null>(null);
  const [chats] = useState<Chat[]>(initialChats);
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [missions, setMissions] = useState<Mission[]>(initialMissions);
  const [missionTab, setMissionTab] = useState<'available' | 'my'>('available');
  const [messages, setMessages] = useState<Message[]>(chatMessages);
  const [messageInput, setMessageInput] = useState('');
  const [feedTab, setFeedTab] = useState<'foryou' | 'best'>('foryou');

  useEffect(() => {
    if (activeTab === 'feed' && posts.length > 0 && !selectedPost) {
      setSelectedPost(posts[0]);
    }
    if (activeTab === 'chats' && chats.length > 0 && !selectedChat) {
      setSelectedChat(chats[0]);
    }
  }, [activeTab, posts, chats, selectedPost, selectedChat]);

  const handleVote = (postId: string, voteType: 'up' | 'down') => {
    setPosts(prev => prev.map(post => {
      if (post.id !== postId) return post;
      let newUpvotes = post.upvotes;
      let newDownvotes = post.downvotes;
      let newVote = voteType;

      if (post.userVote === voteType) {
        newVote = null;
        if (voteType === 'up') newUpvotes--;
        else newDownvotes--;
      } else {
        if (post.userVote === 'up') newUpvotes--;
        if (post.userVote === 'down') newDownvotes--;
        if (voteType === 'up') newUpvotes++;
        else newDownvotes++;
      }

      return { ...post, upvotes: newUpvotes, downvotes: newDownvotes, userVote: newVote };
    }));

    if (selectedPost?.id === postId) {
      setSelectedPost(prev => {
        if (!prev) return prev;
        let newUpvotes = prev.upvotes;
        let newDownvotes = prev.downvotes;
        let newVote = voteType;

        if (prev.userVote === voteType) {
          newVote = null;
          if (voteType === 'up') newUpvotes--;
          else newDownvotes--;
        } else {
          if (prev.userVote === 'up') newUpvotes--;
          if (prev.userVote === 'down') newDownvotes--;
          if (voteType === 'up') newUpvotes++;
          else newDownvotes++;
        }

        return { ...prev, upvotes: newUpvotes, downvotes: newDownvotes, userVote: newVote };
      });
    }
  };

  const handleMessageVote = (messageId: string, voteType: 'up' | 'down') => {
    setMessages(prev => prev.map(msg => {
      if (msg.id !== messageId) return msg;
      let newUpvotes = msg.upvotes;
      let newDownvotes = msg.downvotes;
      let newVote = voteType;

      if (msg.userVote === voteType) {
        newVote = null;
        if (voteType === 'up') newUpvotes--;
        else newDownvotes--;
      } else {
        if (msg.userVote === 'up') newUpvotes--;
        if (msg.userVote === 'down') newDownvotes--;
        if (voteType === 'up') newUpvotes++;
        else newDownvotes++;
      }

      return { ...msg, upvotes: newUpvotes, downvotes: newDownvotes, userVote: newVote };
    }));
  };

  const handleLike = (postId: string) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) return { ...post, liked: !post.liked };
      return post;
    }));

    if (selectedPost?.id === postId) {
      setSelectedPost(prev => prev ? { ...prev, liked: !prev.liked } : prev);
    }
  };

  const handleAcceptMission = (missionId: string) => {
    setMissions(prev => prev.map(mission => {
      if (mission.id === missionId) {
        return { ...mission, status: 'in_progress' as const, participants: mission.participants + 1 };
      }
      return mission;
    }));

    if (selectedMission?.id === missionId) {
      setSelectedMission(prev => prev ? { ...prev, status: 'in_progress' as const, participants: prev.participants + 1 } : prev);
    }
  };

  const getMissionIcon = (type: Mission['type']) => {
    switch (type) {
      case 'view': return <Eye size={16} />;
      case 'poll': return <CheckCircle size={16} />;
      case 'reaction': return <Heart size={16} />;
      case 'share': return <Repeat2 size={16} />;
    }
  };

  const renderSidebar = () => (
    <div className="w-16 bg-tg-dark border-r border-tg-border flex flex-col items-center py-4">
      <div className="text-tg-accent font-bold text-2xl mb-8">TG</div>

      <div className="flex flex-col gap-2 flex-1">
        <button
          onClick={() => { setActiveTab('chats'); setSelectedChat(null); }}
          className={`p-3 rounded-lg transition-all ${activeTab === 'chats' ? 'bg-tg-accent text-white' : 'text-tg-muted hover:bg-tg-hover hover:text-white'}`}
        >
          <MessageCircle size={22} />
        </button>
        <button
          onClick={() => setActiveTab('feed')}
          className={`p-3 rounded-lg transition-all ${activeTab === 'feed' ? 'bg-tg-accent text-white' : 'text-tg-muted hover:bg-tg-hover hover:text-white'}`}
        >
          <Rss size={22} />
        </button>
        <button
          onClick={() => setActiveTab('missions')}
          className={`p-3 rounded-lg transition-all ${activeTab === 'missions' ? 'bg-tg-accent text-white' : 'text-tg-muted hover:bg-tg-hover hover:text-white'}`}
        >
          <Target size={22} />
        </button>
        <button
          onClick={() => setActiveTab('settings')}
          className={`p-3 rounded-lg transition-all ${activeTab === 'settings' ? 'bg-tg-accent text-white' : 'text-tg-muted hover:bg-tg-hover hover:text-white'}`}
        >
          <Settings size={22} />
        </button>
      </div>

      <div className="mt-auto">
        <div className="w-10 h-10 rounded-full bg-tg-card flex items-center justify-center text-tg-accent font-semibold hover:ring-2 hover:ring-tg-accent cursor-pointer transition-all">
          U
        </div>
      </div>
    </div>
  );

  const renderMiddlePanel = () => {
    if (activeTab === 'chats') {
      return (
        <div className="w-80 bg-tg-dark border-r border-tg-border flex flex-col">
          <div className="p-4 border-b border-tg-border">
            <div className="relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-tg-muted" />
              <input
                type="text"
                placeholder="Search chats..."
                className="w-full bg-tg-card rounded-lg pl-10 pr-4 py-2.5 text-white placeholder-tg-muted border border-transparent focus:border-tg-accent outline-none transition-all"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {chats.map(chat => (
              <div
                key={chat.id}
                onClick={() => setSelectedChat(chat)}
                className={`p-3 cursor-pointer transition-all flex items-center gap-3 ${selectedChat?.id === chat.id ? 'bg-tg-hover' : 'hover:bg-tg-hover'}`}
              >
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-tg-card flex items-center justify-center text-lg font-semibold text-white">
                    {chat.name.charAt(0)}
                  </div>
                  {chat.online && (
                    <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-tg-dark" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-white truncate">{chat.name}</span>
                      {chat.isChannel && <span className="text-xs text-tg-muted">CHANNEL</span>}
                    </div>
                    <span className="text-xs text-tg-muted">{chat.time}</span>
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <p className="text-sm text-tg-muted truncate">{chat.lastMessage}</p>
                    {chat.unread > 0 && (
                      <span className="bg-tg-accent text-white text-xs rounded-full px-2 py-0.5 min-w-[20px] text-center">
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

    if (activeTab === 'feed') {
      return (
        <div className="w-96 bg-tg-dark border-r border-tg-border flex flex-col">
          <div className="p-4 border-b border-tg-border">
            <div className="flex gap-2">
              <button
                onClick={() => setFeedTab('foryou')}
                className={`flex-1 py-2 rounded-lg font-medium transition-all ${feedTab === 'foryou' ? 'bg-tg-accent text-white' : 'text-tg-muted hover:bg-tg-hover'}`}
              >
                For You
              </button>
              <button
                onClick={() => setFeedTab('best')}
                className={`flex-1 py-2 rounded-lg font-medium transition-all ${feedTab === 'best' ? 'bg-tg-accent text-white' : 'text-tg-muted hover:bg-tg-hover'}`}
              >
                Best
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {posts
              .sort((a, b) => feedTab === 'best' ? b.upvotes - a.upvotes : 0)
              .map(post => (
                <div
                  key={post.id}
                  onClick={() => setSelectedPost(post)}
                  className={`p-4 border-b border-tg-border cursor-pointer transition-all ${selectedPost?.id === post.id ? 'bg-tg-hover' : 'hover:bg-tg-hover'}`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-tg-card flex items-center justify-center text-sm font-semibold text-white">
                      {post.author.charAt(0)}
                    </div>
                    <div>
                      <span className="font-medium text-white">{post.author}</span>
                      <span className="text-tg-muted text-sm ml-2">{post.channel}</span>
                    </div>
                    <span className="text-tg-muted text-sm ml-auto">{post.time}</span>
                  </div>

                  <p className="text-white text-sm leading-relaxed line-clamp-3 mb-3">{post.content}</p>

                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={(e) => { e.stopPropagation(); handleVote(post.id, 'up'); }}
                        className={`transition-colors ${post.userVote === 'up' ? 'text-tg-orange' : 'text-tg-muted hover:text-white'}`}
                      >
                        <ChevronUp size={18} />
                      </button>
                      <span className={`font-medium ${post.userVote === 'up' ? 'text-tg-orange' : 'text-tg-muted'}`}>
                        {post.upvotes - post.downvotes}
                      </span>
                      <button
                        onClick={(e) => { e.stopPropagation(); handleVote(post.id, 'down'); }}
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

    if (activeTab === 'missions') {
      return (
        <div className="w-96 bg-tg-dark border-r border-tg-border flex flex-col">
          <div className="p-4 border-b border-tg-border">
            <div className="flex gap-2 mb-4">
              <button
                onClick={() => setMissionTab('available')}
                className={`flex-1 py-2 rounded-lg font-medium transition-all ${missionTab === 'available' ? 'bg-tg-accent text-white' : 'text-tg-muted hover:bg-tg-hover'}`}
              >
                Available
              </button>
              <button
                onClick={() => setMissionTab('my')}
                className={`flex-1 py-2 rounded-lg font-medium transition-all ${missionTab === 'my' ? 'bg-tg-accent text-white' : 'text-tg-muted hover:bg-tg-hover'}`}
              >
                My Missions
              </button>
            </div>

            <div className="bg-tg-card rounded-lg p-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Trophy className="text-yellow-500" size={20} />
                <div>
                  <p className="text-white text-sm font-medium">Your Rating: {profileStats.rating}</p>
                  <p className="text-tg-muted text-xs">{profileStats.missionsCompleted} missions completed</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-tg-orange font-bold">{profileStats.points} pts</p>
                <p className="text-tg-muted text-xs">{profileStats.rank}</p>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {(missionTab === 'available' ? missions.filter(m => m.status === 'available') : missions.filter(m => m.status === 'in_progress' || m.status === 'completed')).map(mission => (
              <div
                key={mission.id}
                onClick={() => setSelectedMission(mission)}
                className={`p-4 border-b border-tg-border cursor-pointer transition-all ${selectedMission?.id === mission.id ? 'bg-tg-hover' : 'hover:bg-tg-hover'}`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${mission.status === 'completed' ? 'bg-tg-success/20 text-tg-success' : 'bg-tg-accent/20 text-tg-accent'}`}>
                    {getMissionIcon(mission.type)}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-medium">{mission.title}</h3>
                    <p className="text-tg-muted text-sm mt-1 line-clamp-2">{mission.description}</p>

                    <div className="flex items-center gap-4 mt-3">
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
                        className="h-full bg-tg-accent rounded-full transition-all"
                        style={{ width: `${(mission.participants / mission.maxParticipants) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (activeTab === 'settings') {
      return (
        <div className="w-96 bg-tg-dark border-r border-tg-border flex flex-col">
          <div className="p-4 border-b border-tg-border">
            <h2 className="text-white text-lg font-semibold">Settings</h2>
          </div>

          <div className="flex-1 overflow-y-auto">
            <div className="p-4 flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-tg-card flex items-center justify-center text-2xl font-semibold text-tg-accent">
                U
              </div>
              <div>
                <h3 className="text-white font-semibold text-lg">User Name</h3>
                <p className="text-tg-muted">@username</p>
                <div className="flex items-center gap-2 mt-1">
                  <Star className="text-yellow-500" size={14} />
                  <span className="text-sm text-white">{profileStats.rating} Rating</span>
                </div>
              </div>
            </div>

            <div className="border-t border-tg-border">
              {[
                { icon: <User size={20} />, label: 'Account', desc: 'Privacy, security, account info' },
                { icon: <Bell size={20} />, label: 'Notifications', desc: 'Messages, groups, channels' },
                { icon: <Lock size={20} />, label: 'Privacy', desc: 'Blocked users, sessions' },
                { icon: <Palette size={20} />, label: 'Appearance', desc: 'Theme, chat background' },
                { icon: <Target size={20} />, label: 'Mission Settings', desc: 'Preferences, notifications' },
                { icon: <HelpCircle size={20} />, label: 'Help', desc: 'FAQ, support, contact' },
              ].map((item, i) => (
                <div key={i} className="p-4 hover:bg-tg-hover cursor-pointer transition-all flex items-center gap-4">
                  <div className="text-tg-muted">{item.icon}</div>
                  <div>
                    <p className="text-white">{item.label}</p>
                    <p className="text-tg-muted text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-tg-border p-4">
              <button className="w-full flex items-center gap-3 text-tg-error hover:bg-tg-error/10 p-3 rounded-lg transition-all">
                <LogOut size={20} />
                <span>Log Out</span>
              </button>
            </div>
          </div>
        </div>
      );
    }
  };

  const renderRightPanel = () => {
    if (activeTab === 'chats' && selectedChat) {
      return (
        <div className="flex-1 bg-tg-dark flex flex-col">
          <div className="h-14 border-b border-tg-border flex items-center px-4 gap-3">
            <button
              onClick={() => setSelectedChat(null)}
              className="lg:hidden p-2 hover:bg-tg-hover rounded-lg text-tg-muted"
            >
              <ArrowLeft size={20} />
            </button>
            <div className="w-10 h-10 rounded-full bg-tg-card flex items-center justify-center font-semibold text-white">
              {selectedChat.name.charAt(0)}
            </div>
            <div className="flex-1">
              <h3 className="text-white font-medium">{selectedChat.name}</h3>
              <p className="text-tg-muted text-sm">{selectedChat.online ? 'Online' : 'Last seen recently'}</p>
            </div>
            <button className="p-2 hover:bg-tg-hover rounded-lg text-tg-muted">
              <MoreHorizontal size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map(msg => (
              <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-md ${msg.sender === 'me' ? 'bg-tg-accent text-white' : 'bg-tg-card text-white'} rounded-2xl px-4 py-2.5 ${msg.sender === 'me' ? 'rounded-br-sm' : 'rounded-bl-sm'}`}>
                  <p>{msg.text}</p>
                  <div className="flex items-center justify-end gap-2 mt-1">
                    <span className="text-xs opacity-70">{msg.time}</span>
                    {(msg.upvotes > 0 || msg.downvotes > 0) && (
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleMessageVote(msg.id, 'up')}
                          className={`p-0.5 rounded ${msg.userVote === 'up' ? 'text-tg-orange' : 'text-white/50 hover:text-white'}`}
                        >
                          <ChevronUp size={12} />
                        </button>
                        <span className="text-xs">{msg.upvotes - msg.downvotes}</span>
                        <button
                          onClick={() => handleMessageVote(msg.id, 'down')}
                          className={`p-0.5 rounded ${msg.userVote === 'down' ? 'text-tg-error' : 'text-white/50 hover:text-white'}`}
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

          <div className="p-4 border-t border-tg-border">
            <div className="flex items-center gap-3 bg-tg-card rounded-xl px-4 py-2">
              <input
                type="text"
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                placeholder="Message..."
                className="flex-1 bg-transparent text-white placeholder-tg-muted outline-none"
              />
              <button className="p-2 hover:bg-tg-hover rounded-lg text-tg-accent">
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      );
    }

    if (activeTab === 'feed' && selectedPost) {
      return (
        <div className="flex-1 bg-tg-dark flex flex-col">
          <div className="h-14 border-b border-tg-border flex items-center px-4 gap-3">
            <button
              onClick={() => setSelectedPost(null)}
              className="lg:hidden p-2 hover:bg-tg-hover rounded-lg text-tg-muted"
            >
              <ArrowLeft size={20} />
            </button>
            <div className="w-10 h-10 rounded-full bg-tg-card flex items-center justify-center font-semibold text-white">
              {selectedPost.author.charAt(0)}
            </div>
            <div>
              <h3 className="text-white font-medium">{selectedPost.author}</h3>
              <p className="text-tg-muted text-sm">{selectedPost.channel}</p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            <p className="text-white text-lg leading-relaxed mb-6">{selectedPost.content}</p>

            <div className="flex items-center gap-6 pb-4 border-b border-tg-border">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleVote(selectedPost.id, 'up')}
                  className={`p-2 rounded-lg transition-all ${selectedPost.userVote === 'up' ? 'bg-tg-orange/20 text-tg-orange' : 'hover:bg-tg-hover text-tg-muted'}`}
                >
                  <ChevronUp size={24} />
                </button>
                <span className={`text-xl font-bold ${selectedPost.userVote === 'up' ? 'text-tg-orange' : 'text-white'}`}>
                  {selectedPost.upvotes - selectedPost.downvotes}
                </span>
                <button
                  onClick={() => handleVote(selectedPost.id, 'down')}
                  className={`p-2 rounded-lg transition-all ${selectedPost.userVote === 'down' ? 'bg-tg-error/20 text-tg-error' : 'hover:bg-tg-hover text-tg-muted'}`}
                >
                  <ChevronDown size={24} />
                </button>
              </div>

              <button
                onClick={() => handleLike(selectedPost.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${selectedPost.liked ? 'bg-red-500/20 text-red-500' : 'hover:bg-tg-hover text-tg-muted'}`}
              >
                <Heart size={20} fill={selectedPost.liked ? 'currentColor' : 'none'} />
              </button>

              <button className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-tg-hover text-tg-muted transition-all">
                <Repeat2 size={20} />
                <span>{selectedPost.reposts}</span>
              </button>

              <button className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-tg-hover text-tg-muted transition-all">
                <MessageSquare size={20} />
                <span>{selectedPost.replies}</span>
              </button>
            </div>

            <div className="flex items-center gap-4 text-tg-muted text-sm mb-6">
              <div className="flex items-center gap-1">
                <Eye size={16} />
                <span>{selectedPost.views.toLocaleString()} views</span>
              </div>
              <span>{selectedPost.time} ago</span>
            </div>

            <div className="space-y-4">
              <h4 className="text-white font-semibold">Comments</h4>
              {[1, 2, 3].map(i => (
                <div key={i} className="bg-tg-card rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-tg-border flex items-center justify-center text-sm text-white">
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

    if (activeTab === 'missions' && selectedMission) {
      return (
        <div className="flex-1 bg-tg-dark flex flex-col">
          <div className="h-14 border-b border-tg-border flex items-center px-4 gap-3">
            <button
              onClick={() => setSelectedMission(null)}
              className="lg:hidden p-2 hover:bg-tg-hover rounded-lg text-tg-muted"
            >
              <ArrowLeft size={20} />
            </button>
            <div className="p-2 rounded-lg bg-tg-accent/20 text-tg-accent">
              {getMissionIcon(selectedMission.type)}
            </div>
            <h3 className="text-white font-medium flex-1">{selectedMission.title}</h3>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            <div className="bg-tg-card rounded-xl p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Zap className="text-tg-orange" size={24} />
                  <span className="text-3xl font-bold text-tg-orange">{selectedMission.reward}</span>
                  <span className="text-tg-muted">points</span>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${selectedMission.status === 'completed' ? 'bg-tg-success/20 text-tg-success' : selectedMission.status === 'in_progress' ? 'bg-yellow-500/20 text-yellow-500' : 'bg-tg-accent/20 text-tg-accent'}`}>
                  {selectedMission.status === 'completed' ? 'Completed' : selectedMission.status === 'in_progress' ? 'In Progress' : 'Available'}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2 text-tg-muted">
                  <Clock size={16} />
                  <span>Deadline: {selectedMission.deadline}</span>
                </div>
                <div className="flex items-center gap-2 text-tg-muted">
                  <User size={16} />
                  <span>{selectedMission.participants}/{selectedMission.maxParticipants} participants</span>
                </div>
              </div>

              <div className="mt-4 h-2 bg-tg-border rounded-full overflow-hidden">
                <div
                  className="h-full bg-tg-accent rounded-full"
                  style={{ width: `${(selectedMission.participants / selectedMission.maxParticipants) * 100}%` }}
                />
              </div>
            </div>

            <div className="mb-6">
              <h4 className="text-white font-semibold mb-3">Description</h4>
              <p className="text-tg-muted leading-relaxed">{selectedMission.description}</p>
            </div>

            <div className="mb-6">
              <h4 className="text-white font-semibold mb-3">Requirements</h4>
              <ul className="space-y-2 text-tg-muted">
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-tg-success" />
                  Active account with verified email
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-tg-success" />
                  Minimum rating of 10
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-tg-success" />
                  Complete within deadline
              </li>
              </ul>
            </div>

            <div className="bg-tg-card rounded-xl p-4 flex items-center gap-4">
              <div className="flex-1">
                <p className="text-white font-medium">Estimated time</p>
                <p className="text-tg-muted text-sm">~5 minutes to complete</p>
              </div>
              <div className="text-right">
                <p className="text-tg-orange font-bold">{selectedMission.reward} pts</p>
                <p className="text-tg-muted text-sm">reward</p>
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-tg-border">
            {selectedMission.status === 'available' ? (
              <button
                onClick={() => handleAcceptMission(selectedMission.id)}
                className="w-full py-3 rounded-xl bg-tg-orange text-white font-semibold hover:bg-tg-orange/90 transition-all flex items-center justify-center gap-2"
              >
                <PlayCircle size={20} />
                Accept Mission
              </button>
            ) : selectedMission.status === 'in_progress' ? (
              <button className="w-full py-3 rounded-xl bg-tg-accent text-white font-semibold hover:bg-tg-accent/90 transition-all flex items-center justify-center gap-2">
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

    if (activeTab === 'settings') {
      return (
        <div className="flex-1 bg-tg-dark flex items-center justify-center">
          <div className="text-center">
            <div className="w-20 h-20 rounded-full bg-tg-card flex items-center justify-center mx-auto mb-4">
              <User className="text-tg-muted" size={40} />
            </div>
            <h3 className="text-white text-xl font-semibold mb-2">User Name</h3>
            <p className="text-tg-muted">@username</p>
            <div className="flex items-center justify-center gap-6 mt-6">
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
      );
    }

    return (
      <div className="flex-1 bg-tg-dark flex items-center justify-center">
        <div className="text-center text-tg-muted">
          <p>Select an item to view details</p>
        </div>
      </div>
    );
  };

  return (
    <div className="h-screen bg-tg-dark flex overflow-hidden">
      {renderSidebar()}
      {renderMiddlePanel()}
      {renderRightPanel()}
    </div>
  );
}

export default App;
