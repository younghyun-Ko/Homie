/* ─────────────────────────────────────────────────
   Shared TypeScript types for Homie AI Chatbot
───────────────────────────────────────────────── */

export type MessageRole = 'user' | 'bot';

export interface Message {
  id: string;
  role: MessageRole;
  text: string;
  /** Optional rich HTML content rendered below the text */
  richHtml?: string;
  timestamp: number;
  /** true while the bot is streaming tokens in real-time */
  isStreaming?: boolean;
  /** true if the API returned an error for this message */
  isError?: boolean;
  /** Property that was referenced when this message was sent */
  referencedProperty?: any; // We can use 'any' to avoid circular dependency for now, or import PropertyData
  /** If true, this message is not displayed in the UI but is sent to the API */
  isHidden?: boolean;
}

export interface Conversation {
  id: string;
  title: string;
  createdAt: number;
}

export interface QuickStarter {
  icon: string;
  title: string;
  description: string;
  prompt: string;
}

export interface CapabilityChip {
  label: string;
  color: string;
}

export type MessageAction = 'copy' | 'like' | 'dislike';
