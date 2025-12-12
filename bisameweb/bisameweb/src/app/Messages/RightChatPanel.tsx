import React, { memo } from "react";
import ChatArea from "./ChatArea";
import { Message } from "./types";
import { ChatsPayload, InitialContext } from "./interfaces";
import StartConversation from "./StartConversation";

interface RightChatPanelProps {
  selectedMessage: Message | null;
  initialContext: InitialContext;
  messageSearchParams: ChatsPayload | null;
  onSendMessage: (content: string) => void;
}

const RightChatPanel: React.FC<RightChatPanelProps> = memo(
  ({ selectedMessage, initialContext, messageSearchParams, onSendMessage }) => {
    if (!selectedMessage || !messageSearchParams) {
      return (
        <div className="flex-1 flex flex-col bg-white">
          <StartConversation />
        </div>
      );
    }

    return (
      <div className="flex-1 flex flex-col bg-white">
        <ChatArea
          currentUserId={initialContext?.userId as string}
          messageSearchParams={messageSearchParams}
          selectedMessage={selectedMessage}
          onSendMessage={onSendMessage}
        />
      </div>
    );
  }
);

RightChatPanel.displayName = "RightChatPanel";

export default RightChatPanel;
