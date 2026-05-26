export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      chats: {
        Row: {
          id: string
          title: string
          metadata: Json | null
          created_at: string
        }
        Insert: {
          id: string
          title: string
          metadata?: Json | null
          created_at?: string
        }
        Update: {
          id?: string
          title?: string
          metadata?: Json | null
          created_at?: string
        }
        Relationships: []
      }
      messages: {
        Row: {
          id: string
          chat_id: string
          role: string
          text: string
          created_at: string
        }
        Insert: {
          id: string
          chat_id: string
          role: string
          text: string
          created_at?: string
        }
        Update: {
          id?: string
          chat_id?: string
          role?: string
          text?: string
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_chat_id_fkey"
            columns: ["chat_id"]
            referencedRelation: "chats"
            referencedColumns: ["id"]
          }
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
