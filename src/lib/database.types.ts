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
      discussions: {
        Row: {
          id: string
          content: string
          initial_value: number
          user_name: string
          created_at: string
        }
        Insert: {
          id?: string
          content: string
          initial_value?: number
          user_name?: string
          created_at?: string
        }
        Update: {
          id?: string
          content?: string
          initial_value?: number
          user_name?: string
          created_at?: string
        }
      }
      replies: {
        Row: {
          id: string
          discussion_id: string
          parent_reply_id: string | null
          operation: string
          value: number
          calculated_result: number
          user_name: string
          created_at: string
        }
        Insert: {
          id?: string
          discussion_id: string
          parent_reply_id?: string | null
          operation: string
          value: number
          calculated_result: number
          user_name?: string
          created_at?: string
        }
        Update: {
          id?: string
          discussion_id?: string
          parent_reply_id?: string | null
          operation?: string
          value?: number
          calculated_result?: number
          user_name?: string
          created_at?: string
        }
      }
    }
  }
}
