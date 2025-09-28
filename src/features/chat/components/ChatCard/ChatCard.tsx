interface IChatCardProps {
  handleChatClick: () => void;
  conversationId: string;
}

export function ChatCard(props: IChatCardProps) {
  const { handleChatClick, conversationId } = props;

  

  return (
    <div
      className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 transition-colors cursor-pointer border-b"
      onClick={handleChatClick}
    >
      {/* Временно без изображения */}
      <div className="w-12 h-12 rounded-full bg-gray-300" />

      <div className="flex flex-col flex-1 min-w-0">
        <div className="flex justify-between items-center">
          <span className="font-medium text-sm text-gray-900 truncate">wefewfwefwefwef</span>
          <span className="text-xs text-gray-500">18:20</span>
        </div>
        <div className="flex justify-between items-center mt-1">
          <span className="text-sm text-gray-600 truncate flex-1">You: trhhhhhh wef</span>
          <span className="ml-2 bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            1
          </span>
        </div>
      </div>
    </div>
  );
}
