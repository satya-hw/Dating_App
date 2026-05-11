import { useNavigate } from "react-router-dom";
import { useState } from "react";

const mockUsers = [
  { 
    id: 1, 
    name: "Sarah Chen", 
    age: 25,
    lastMessage: "Hey! How was your day? Would love to grab coffee sometime! ", 
    image: "https://randomuser.me/api/portraits/women/1.jpg",
    time: "2 min ago",
    online: true,
    unread: 3,
    verified: true,
    matchDate: "2 days ago"
  },
  { 
    id: 2, 
    name: "Alex Thompson", 
    age: 28,
    lastMessage: "That sounds amazing! When are you free?", 
    image: "https://randomuser.me/api/portraits/men/2.jpg",
    time: "15 min ago",
    online: true,
    unread: 1,
    verified: false,
    matchDate: "1 week ago"
  },
  { 
    id: 3, 
    name: "Emma Wilson", 
    age: 26,
    lastMessage: "Thanks for the great conversation yesterday!", 
    image: "https://randomuser.me/api/portraits/women/3.jpg",
    time: "1 hour ago",
    online: false,
    unread: 0,
    verified: true,
    matchDate: "3 days ago"
  },
  { 
    id: 4, 
    name: "Michael Park", 
    age: 29,
    lastMessage: "Looking forward to our date tonight! ", 
    image: "https://randomuser.me/api/portraits/men/4.jpg",
    time: "3 hours ago",
    online: false,
    unread: 2,
    verified: true,
    matchDate: "5 days ago"
  },
  { 
    id: 5, 
    name: "Jessica Lee", 
    age: 24,
    lastMessage: "What's your favorite restaurant in the city?", 
    image: "https://randomuser.me/api/portraits/women/5.jpg",
    time: "Yesterday",
    online: true,
    unread: 0,
    verified: false,
    matchDate: "2 weeks ago"
  },
  { 
    id: 6, 
    name: "David Martinez", 
    age: 31,
    lastMessage: "Have a great weekend! ", 
    image: "https://randomuser.me/api/portraits/men/6.jpg",
    time: "2 days ago",
    online: false,
    unread: 0,
    verified: true,
    matchDate: "3 weeks ago"
  }
];

function ChatList() {
  const navigate = useNavigate();
  const [users, setUsers] = useState(mockUsers);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [showFilters, setShowFilters] = useState(false);

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (selectedFilter === "online") return matchesSearch && user.online;
    if (selectedFilter === "unread") return matchesSearch && user.unread > 0;
    if (selectedFilter === "verified") return matchesSearch && user.verified;
    
    return matchesSearch;
  });

  const handleDeleteChat = (e, userId) => {
    e.stopPropagation();
    setUsers(users.filter(user => user.id !== userId));
  };

  const handleMarkAsRead = (e, userId) => {
    e.stopPropagation();
    setUsers(users.map(user => 
      user.id === userId ? { ...user, unread: 0 } : user
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-900 via-purple-900 to-black text-white">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-lg">
        <div className="flex justify-between items-center px-6 py-4">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate("/home")}
              className="p-2 rounded-lg hover:bg-gray-800/50 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <h1 className="text-xl font-bold">Messages</h1>
            <div className="bg-pink-500 text-xs px-2 py-1 rounded-full">
              {filteredUsers.length}
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className="p-2 rounded-lg hover:bg-gray-800/50 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="pt-20 px-6 pb-4">
        <div className="relative mb-4">
          <input
            type="text"
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-black/40 backdrop-blur-lg text-white px-12 py-3 rounded-xl border border-gray-700 focus:border-pink-500 focus:outline-none placeholder-gray-400"
          />
          <svg className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery("")}
              className="absolute right-4 top-3.5 text-gray-400 hover:text-white"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        {/* Filter Pills */}
        {showFilters && (
          <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
            <button
              onClick={() => setSelectedFilter("all")}
              className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                selectedFilter === "all" 
                  ? "bg-pink-500 text-white" 
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }`}
            >
              All Chats
            </button>
            <button
              onClick={() => setSelectedFilter("online")}
              className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                selectedFilter === "online" 
                  ? "bg-pink-500 text-white" 
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }`}
            >
              Online
            </button>
            <button
              onClick={() => setSelectedFilter("unread")}
              className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                selectedFilter === "unread" 
                  ? "bg-pink-500 text-white" 
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }`}
            >
              Unread
            </button>
            <button
              onClick={() => setSelectedFilter("verified")}
              className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                selectedFilter === "verified" 
                  ? "bg-pink-500 text-white" 
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }`}
            >
              Verified
            </button>
          </div>
        )}

        {/* Online Users Summary */}
        <div className="flex items-center gap-4 mb-4 text-sm text-gray-400">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span>{users.filter(u => u.online).length} online</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
            <span>{users.reduce((acc, u) => acc + u.unread, 0)} unread messages</span>
          </div>
        </div>
      </div>

      {/* Chat List */}
      <div className="px-6 pb-6">
        {filteredUsers.length === 0 ? (
          <div className="text-center py-12">
            <svg className="w-16 h-16 mx-auto mb-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <p className="text-gray-400">No conversations found</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredUsers.map((user) => (
              <div
                key={user.id}
                onClick={() => navigate(`/chat/${user.id}`)}
                className="bg-black/40 backdrop-blur-lg rounded-xl p-4 cursor-pointer hover:bg-black/60 transition-all duration-200 border border-gray-800 hover:border-pink-500/50"
              >
                <div className="flex items-start gap-4">
                  {/* Profile Image */}
                  <div className="relative">
                    <img 
                      src={user.image} 
                      className="w-14 h-14 rounded-full object-cover border-2 border-gray-700" 
                    />
                    {user.online && (
                      <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-black"></div>
                    )}
                    {user.verified && (
                      <div className="absolute top-0 right-0 w-4 h-4 bg-blue-500 rounded-full border-2 border-black flex items-center justify-center">
                        <svg className="w-2 h-2 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </div>

                  {/* Chat Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-white truncate">
                          {user.name}, {user.age}
                        </h3>
                        {user.unread > 0 && (
                          <span className="bg-pink-500 text-xs px-2 py-0.5 rounded-full">
                            {user.unread}
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-gray-400 whitespace-nowrap ml-2">
                        {user.time}
                      </span>
                    </div>
                    
                    <p className={`text-sm truncate mb-2 ${
                      user.unread > 0 ? "text-white font-medium" : "text-gray-400"
                    }`}>
                      {user.lastMessage}
                    </p>
                    
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span>Matched {user.matchDate}</span>
                      {user.online && <span className="text-green-400">Active now</span>}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={(e) => handleMarkAsRead(e, user.id)}
                      className="p-1.5 rounded-lg hover:bg-gray-700 transition-colors"
                      title="Mark as read"
                    >
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </button>
                    <button
                      onClick={(e) => handleDeleteChat(e, user.id)}
                      className="p-1.5 rounded-lg hover:bg-red-500/20 transition-colors"
                      title="Delete chat"
                    >
                      <svg className="w-4 h-4 text-gray-400 hover:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ChatList;