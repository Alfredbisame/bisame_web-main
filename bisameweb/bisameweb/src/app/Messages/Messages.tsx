"use client";

import React, {
  useState,
  useMemo,
  useEffect,
  useCallback,
  useRef,
} from "react";
import RightChatPanel from "./RightChatPanel";
import LeftChatPanel from "./LeftChatPanel";
import useChatContact from "./hooks/use-chat-contacts";
import useFormatChatContact from "./hooks/use-format-chat-contact";
import {
  APIChatMessage,
  ChatsPayload,
  InitialContext,
  MessagesProps,
} from "./interfaces";
import { Message } from "./types";
import ChatSystemHeader from "./ChatSystemHeader";
import useSendChats from "./hooks/use-send-chat";
import { ChatMessageType } from "./enum";
import { nanoid } from "nanoid";

const Messages: React.FC<MessagesProps> = ({ initialContext }) => {
  const { chatContactsData, isLoadingChatContacts } = useChatContact();
  const userId = useMemo(
    () => initialContext?.userId ?? "",
    [initialContext?.userId]
  );

  const formattedMessages = useFormatChatContact(chatContactsData, userId);

  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const hasSetInitialMessage = useRef(false);

  useEffect(() => {
    if (
      !hasSetInitialMessage.current &&
      !selectedMessage &&
      formattedMessages?.length > 0
    ) {
      setSelectedMessage(formattedMessages[0]);
      hasSetInitialMessage.current = true;
    }
  }, [formattedMessages, selectedMessage]);

  const messageSearchParams: ChatsPayload | null = useMemo(() => {
    if (!selectedMessage) return null;

    return {
      userId1: userId,
      userId2: selectedMessage.id,
      listingId: selectedMessage.listingId,
    };
  }, [userId, selectedMessage]);

  const { chatHandler } = useSendChats(userId);

  const handleSendMessage = useCallback(
    async (content: string) => {
      if (!content.trim()) {
        console.warn("Cannot send empty message");
        return;
      }

      if (!selectedMessage) {
        console.warn("No selected message/conversation");
        return;
      }

      if (!userId) {
        console.warn("No userId available");
        return;
      }

      // Create properly typed API message
      const messageDetails: APIChatMessage = {
        messageId: `${Date.now()}-${nanoid(16)}`,
        fromUserId: userId,
        toUserId: selectedMessage.id,
        listingId: selectedMessage.listingId || "",
        message: content,
        messageType: ChatMessageType.Text,
        createdAt: new Date().toISOString(),
      };

      console.log("Sending message:", messageDetails);

      try {
        await chatHandler(messageDetails);
        console.log("Message sent successfully");
      } catch (error) {
        console.error("Failed to send message:", error);
        alert("Failed to send message. Please try again.");
      }
    },
    [selectedMessage, userId, chatHandler]
  );

  const handleSelectMessage = useCallback((message: Message) => {
    console.log("Selected conversation:", message);
    setSelectedMessage(message);
  }, []);

  return (
    <div className="w-full max-w-7xl mx-auto bg-orange-50 rounded-lg border border-gray-50 overflow-hidden">
      <ChatSystemHeader />

      <main className="flex h-[70vh] overflow-hidden">
        <LeftChatPanel
          messages={formattedMessages || []}
          isLoadingChatContacts={isLoadingChatContacts}
          selectedMessage={selectedMessage}
          onSelectMessage={handleSelectMessage}
        />

        <RightChatPanel
          initialContext={initialContext as InitialContext}
          selectedMessage={selectedMessage}
          messageSearchParams={messageSearchParams}
          onSendMessage={handleSendMessage}
        />
      </main>
    </div>
  );
};

export default Messages;
