import { useState, useEffect, useCallback } from 'react';
import {
  Sidebar,
  ChatList,
  ChatView,
  Feed,
  PostView,
  MissionList,
  MissionView,
  SettingsPanel,
} from './components';
import {
  initialChats,
  initialPosts,
  initialMissions,
  chatMessages as initialChatMessages,
  profileStats,
} from './data';
import type {
  Tab,
  Chat,
  Post,
  Mission,
  Message,
  FeedTab,
  MissionTab,
} from './types';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('feed');
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [selectedMission, setSelectedMission] = useState<Mission | null>(null);
  const [chats] = useState<Chat[]>(initialChats);
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [missions, setMissions] = useState<Mission[]>(initialMissions);
  const [missionTab, setMissionTab] = useState<MissionTab>('available');
  const [messages, setMessages] = useState<Message[]>(initialChatMessages);
  const [feedTab, setFeedTab] = useState<FeedTab>('foryou');
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (activeTab === 'feed' && posts.length > 0 && !selectedPost) {
      setSelectedPost(posts[0]);
    }
    if (activeTab === 'chats' && chats.length > 0 && !selectedChat) {
      setSelectedChat(chats[0]);
    }
  }, [activeTab, posts, chats, selectedPost, selectedChat]);

  const handleTabChange = useCallback((tab: Tab) => {
    if (tab === activeTab) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveTab(tab);
      setIsTransitioning(false);
    }, 150);
  }, [activeTab]);

  const handleVote = useCallback((postId: string, voteType: 'up' | 'down') => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        let newUpvotes = post.upvotes;
        let newDownvotes = post.downvotes;
        let newVote: 'up' | 'down' | null = voteType;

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
      })
    );

    setSelectedPost((prev) => {
      if (!prev || prev.id !== postId) return prev;
      let newUpvotes = prev.upvotes;
      let newDownvotes = prev.downvotes;
      let newVote: 'up' | 'down' | null = voteType;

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
  }, []);

  const handleLike = useCallback((postId: string) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id === postId) return { ...post, liked: !post.liked };
        return post;
      })
    );

    setSelectedPost((prev) =>
      prev && prev.id === postId ? { ...prev, liked: !prev.liked } : prev
    );
  }, []);

  const handleMessageVote = useCallback((messageId: string, voteType: 'up' | 'down') => {
    setMessages((prev) =>
      prev.map((msg) => {
        if (msg.id !== messageId) return msg;
        let newUpvotes = msg.upvotes;
        let newDownvotes = msg.downvotes;
        let newVote: 'up' | 'down' | null = voteType;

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
      })
    );
  }, []);

  const handleAcceptMission = useCallback((missionId: string) => {
    setMissions((prev) =>
      prev.map((mission) => {
        if (mission.id === missionId) {
          return {
            ...mission,
            status: 'in_progress' as const,
            participants: mission.participants + 1,
          };
        }
        return mission;
      })
    );

    setSelectedMission((prev) =>
      prev && prev.id === missionId
        ? { ...prev, status: 'in_progress' as const, participants: prev.participants + 1 }
        : prev
    );
  }, []);

  const renderMiddlePanel = () => {
    return (
      <div className={`transition-all duration-300 ${isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
        {activeTab === 'chats' && (
          <ChatList
            chats={chats}
            selectedChat={selectedChat}
            onSelectChat={setSelectedChat}
          />
        )}
        {activeTab === 'feed' && (
          <Feed
            posts={posts}
            feedTab={feedTab}
            selectedPost={selectedPost}
            onFeedTabChange={setFeedTab}
            onSelectPost={setSelectedPost}
            onVote={handleVote}
          />
        )}
        {activeTab === 'missions' && (
          <MissionList
            missions={missions}
            profileStats={profileStats}
            missionTab={missionTab}
            selectedMission={selectedMission}
            onMissionTabChange={setMissionTab}
            onSelectMission={setSelectedMission}
          />
        )}
        {activeTab === 'settings' && <SettingsPanel profileStats={profileStats} />}
      </div>
    );
  };

  const renderRightPanel = () => {
    const contentClassName = `transition-all duration-300 ${isTransitioning ? 'opacity-0 translate-x-4' : 'opacity-100 translate-x-0'}`;

    if (activeTab === 'chats' && selectedChat) {
      return (
        <div className={contentClassName}>
          <ChatView
            chat={selectedChat}
            messages={messages}
            onMessageVote={handleMessageVote}
          />
        </div>
      );
    }

    if (activeTab === 'feed' && selectedPost) {
      return (
        <div className={contentClassName}>
          <PostView
            post={selectedPost}
            onVote={handleVote}
            onLike={handleLike}
          />
        </div>
      );
    }

    if (activeTab === 'missions' && selectedMission) {
      return (
        <div className={contentClassName}>
          <MissionView
            mission={selectedMission}
            onAcceptMission={handleAcceptMission}
          />
        </div>
      );
    }

    if (activeTab === 'settings') {
      return null;
    }

    return (
      <div className={`flex-1 min-w-0 bg-tg-dark flex items-center justify-center ${contentClassName}`}>
        <div className="text-center text-tg-muted p-6">
          <p>Select an item to view details</p>
        </div>
      </div>
    );
  };

  return (
    <div className="h-screen bg-tg-dark flex overflow-hidden">
      <Sidebar activeTab={activeTab} onTabChange={handleTabChange} />
      <div className="flex flex-1 min-w-0">
        <div className="flex flex-1 min-w-0 flex-col md:flex-row">
          {renderMiddlePanel()}
          <div className="hidden md:block flex-1 min-w-0">
            {renderRightPanel()}
          </div>
        </div>
      </div>

      {activeTab === 'chats' && selectedChat && (
        <div className="md:hidden fixed inset-0 bg-tg-dark z-50">
          <ChatView
            chat={selectedChat}
            messages={messages}
            onBack={() => setSelectedChat(null)}
            onMessageVote={handleMessageVote}
          />
        </div>
      )}
      {activeTab === 'feed' && selectedPost && (
        <div className="md:hidden fixed inset-0 bg-tg-dark z-50">
          <PostView
            post={selectedPost}
            onBack={() => setSelectedPost(null)}
            onVote={handleVote}
            onLike={handleLike}
          />
        </div>
      )}
      {activeTab === 'missions' && selectedMission && (
        <div className="md:hidden fixed inset-0 bg-tg-dark z-50">
          <MissionView
            mission={selectedMission}
            onBack={() => setSelectedMission(null)}
            onAcceptMission={handleAcceptMission}
          />
        </div>
      )}
    </div>
  );
}

export default App;
