import { Metadata } from "next";
import { Send } from "lucide-react";

export const metadata: Metadata = {
  title: "Messages",
  description: "Chat with your matches",
};

export default function MessagesPage() {
  return (
    <div className="max-w-6xl mx-auto h-[calc(100vh-8rem)] flex rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden animate-fade-in">
      {/* Conversation List */}
      <div className="w-full sm:w-[380px] border-r border-gray-100 flex flex-col">
        <div className="p-4 border-b border-gray-100">
          <input
            type="text"
            placeholder="Search conversations..."
            className="w-full p-2.5 rounded-xl bg-gray-50 border-0 text-sm outline-none focus:ring-2 focus:ring-kumkum/20"
          />
        </div>
        <div className="flex-1 overflow-y-auto">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className={`flex items-center gap-3 p-4 cursor-pointer transition-colors border-b border-gray-50 ${
                i === 0 ? "bg-kumkum/5" : "hover:bg-gray-50"
              }`}
            >
              <div className="relative flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-gray-100" />
                {i < 2 && (
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-0.5">
                  <h3 className="font-semibold text-sm truncate">User {i + 1}</h3>
                  <span className="text-[10px] text-muted-foreground flex-shrink-0">{i === 0 ? "now" : `${i}h ago`}</span>
                </div>
                <p className="text-xs text-muted-foreground truncate">
                  {i === 0 ? "That sounds great! Let me share..." : "Last message preview here..."}
                </p>
              </div>
              {i < 2 && (
                <span className="w-5 h-5 bg-kumkum text-white text-[10px] rounded-full flex items-center justify-center flex-shrink-0">
                  {i + 1}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="hidden sm:flex flex-1 flex-col">
        {/* Chat Header */}
        <div className="p-4 border-b border-gray-100 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-100" />
          <div>
            <h3 className="font-semibold text-sm">User 1</h3>
            <p className="text-[10px] text-green-600">Online</p>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 p-4 space-y-3 overflow-y-auto bg-jasmine-white/50">
          {/* Received */}
          <div className="flex gap-2 max-w-[70%]">
            <div className="bg-white rounded-2xl rounded-tl-sm p-3 shadow-sm">
              <p className="text-sm">Hi! Thank you for accepting my interest 🙏</p>
              <p className="text-[10px] text-muted-foreground mt-1">10:30 AM</p>
            </div>
          </div>
          {/* Sent */}
          <div className="flex gap-2 max-w-[70%] ml-auto">
            <div className="bg-kumkum/10 rounded-2xl rounded-tr-sm p-3">
              <p className="text-sm">Hello! Thanks for reaching out. I liked your profile too.</p>
              <p className="text-[10px] text-muted-foreground mt-1 flex items-center justify-end gap-1">10:32 AM <span className="text-blue-500">✓✓</span></p>
            </div>
          </div>
          {/* Received */}
          <div className="flex gap-2 max-w-[70%]">
            <div className="bg-white rounded-2xl rounded-tl-sm p-3 shadow-sm">
              <p className="text-sm">That sounds great! Let me share more about my family background.</p>
              <p className="text-[10px] text-muted-foreground mt-1">10:35 AM</p>
            </div>
          </div>
        </div>

        {/* Message Input */}
        <div className="p-4 border-t border-gray-100">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Type a message..."
              className="flex-1 p-3 rounded-xl bg-gray-50 border-0 text-sm outline-none focus:ring-2 focus:ring-kumkum/20"
            />
            <button className="p-3 bg-kumkum text-white rounded-xl hover:bg-kumkum-600 transition-colors">
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
