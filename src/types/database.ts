/**
 * PLAYLINK DB 型（Supabase 自動生成 / project: wrwwppathkkojzyhfziy）
 *
 * ⚠ 手で編集しないこと。スキーマ変更後は再生成する：
 *   npx supabase gen types typescript --project-id wrwwppathkkojzyhfziy --schema public > src/types/database.ts
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      audit_logs: {
        Row: {
          action: string
          actor_id: string | null
          after: Json | null
          before: Json | null
          created_at: string
          device: string | null
          id: string
          match_id: string | null
          target_id: string | null
          target_type: string | null
        }
        Insert: {
          action: string
          actor_id?: string | null
          after?: Json | null
          before?: Json | null
          created_at?: string
          device?: string | null
          id?: string
          match_id?: string | null
          target_id?: string | null
          target_type?: string | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          after?: Json | null
          before?: Json | null
          created_at?: string
          device?: string | null
          id?: string
          match_id?: string | null
          target_id?: string | null
          target_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "audit_logs_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "audit_logs_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "matches"
            referencedColumns: ["id"]
          },
        ]
      }
      event_messages: {
        Row: {
          body: string
          created_at: string
          event_id: string
          id: string
          sender_id: string
        }
        Insert: {
          body: string
          created_at?: string
          event_id: string
          id?: string
          sender_id: string
        }
        Update: {
          body?: string
          created_at?: string
          event_id?: string
          id?: string
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_messages_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_messages_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      event_participants: {
        Row: {
          checked_in_at: string | null
          created_at: string
          event_id: string
          id: string
          status: Database["public"]["Enums"]["participation_status"]
          user_id: string
        }
        Insert: {
          checked_in_at?: string | null
          created_at?: string
          event_id: string
          id?: string
          status?: Database["public"]["Enums"]["participation_status"]
          user_id: string
        }
        Update: {
          checked_in_at?: string | null
          created_at?: string
          event_id?: string
          id?: string
          status?: Database["public"]["Enums"]["participation_status"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_participants_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_participants_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      event_rules: {
        Row: {
          event_id: string
          id: string
          notes: string | null
          ruleset_id: string | null
        }
        Insert: {
          event_id: string
          id?: string
          notes?: string | null
          ruleset_id?: string | null
        }
        Update: {
          event_id?: string
          id?: string
          notes?: string | null
          ruleset_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "event_rules_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_rules_ruleset_id_fkey"
            columns: ["ruleset_id"]
            isOneToOne: false
            referencedRelation: "rulesets"
            referencedColumns: ["id"]
          },
        ]
      }
      event_waitlists: {
        Row: {
          created_at: string
          event_id: string
          id: string
          position: number
          user_id: string
        }
        Insert: {
          created_at?: string
          event_id: string
          id?: string
          position: number
          user_id: string
        }
        Update: {
          created_at?: string
          event_id?: string
          id?: string
          position?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_waitlists_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_waitlists_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          beginner_friendly: boolean
          capacity: number
          cover_image_url: string | null
          created_at: string
          deadline_at: string | null
          description: string | null
          ends_at: string
          facility_id: string | null
          fee_yen: number
          gear_rental: boolean
          gender: Database["public"]["Enums"]["gender_condition"]
          id: string
          join_policy: Database["public"]["Enums"]["join_policy"]
          level: Database["public"]["Enums"]["skill_level"]
          meeting_point: string | null
          organizer_id: string
          ruleset_id: string | null
          solo_welcome: boolean
          sport_id: string
          starts_at: string
          team_id: string | null
          title: string
          updated_at: string
          visibility: Database["public"]["Enums"]["visibility"]
        }
        Insert: {
          beginner_friendly?: boolean
          capacity: number
          cover_image_url?: string | null
          created_at?: string
          deadline_at?: string | null
          description?: string | null
          ends_at: string
          facility_id?: string | null
          fee_yen?: number
          gear_rental?: boolean
          gender?: Database["public"]["Enums"]["gender_condition"]
          id?: string
          join_policy?: Database["public"]["Enums"]["join_policy"]
          level?: Database["public"]["Enums"]["skill_level"]
          meeting_point?: string | null
          organizer_id: string
          ruleset_id?: string | null
          solo_welcome?: boolean
          sport_id: string
          starts_at: string
          team_id?: string | null
          title: string
          updated_at?: string
          visibility?: Database["public"]["Enums"]["visibility"]
        }
        Update: {
          beginner_friendly?: boolean
          capacity?: number
          cover_image_url?: string | null
          created_at?: string
          deadline_at?: string | null
          description?: string | null
          ends_at?: string
          facility_id?: string | null
          fee_yen?: number
          gear_rental?: boolean
          gender?: Database["public"]["Enums"]["gender_condition"]
          id?: string
          join_policy?: Database["public"]["Enums"]["join_policy"]
          level?: Database["public"]["Enums"]["skill_level"]
          meeting_point?: string | null
          organizer_id?: string
          ruleset_id?: string | null
          solo_welcome?: boolean
          sport_id?: string
          starts_at?: string
          team_id?: string | null
          title?: string
          updated_at?: string
          visibility?: Database["public"]["Enums"]["visibility"]
        }
        Relationships: [
          {
            foreignKeyName: "events_facility_id_fkey"
            columns: ["facility_id"]
            isOneToOne: false
            referencedRelation: "facilities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_organizer_id_fkey"
            columns: ["organizer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_ruleset_id_fkey"
            columns: ["ruleset_id"]
            isOneToOne: false
            referencedRelation: "rulesets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_sport_id_fkey"
            columns: ["sport_id"]
            isOneToOne: false
            referencedRelation: "sports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      facilities: {
        Row: {
          address: string | null
          admin_id: string | null
          amenities: string[]
          area: string | null
          created_at: string
          description: string | null
          id: string
          lat: number | null
          lng: number | null
          name: string
          price_per_hour: number
          updated_at: string
        }
        Insert: {
          address?: string | null
          admin_id?: string | null
          amenities?: string[]
          area?: string | null
          created_at?: string
          description?: string | null
          id?: string
          lat?: number | null
          lng?: number | null
          name: string
          price_per_hour?: number
          updated_at?: string
        }
        Update: {
          address?: string | null
          admin_id?: string | null
          amenities?: string[]
          area?: string | null
          created_at?: string
          description?: string | null
          id?: string
          lat?: number | null
          lng?: number | null
          name?: string
          price_per_hour?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "facilities_admin_id_fkey"
            columns: ["admin_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      facility_availability: {
        Row: {
          court_id: string | null
          ends_at: string
          facility_id: string
          id: string
          is_booked: boolean
          starts_at: string
        }
        Insert: {
          court_id?: string | null
          ends_at: string
          facility_id: string
          id?: string
          is_booked?: boolean
          starts_at: string
        }
        Update: {
          court_id?: string | null
          ends_at?: string
          facility_id?: string
          id?: string
          is_booked?: boolean
          starts_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "facility_availability_court_id_fkey"
            columns: ["court_id"]
            isOneToOne: false
            referencedRelation: "facility_courts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "facility_availability_facility_id_fkey"
            columns: ["facility_id"]
            isOneToOne: false
            referencedRelation: "facilities"
            referencedColumns: ["id"]
          },
        ]
      }
      facility_courts: {
        Row: {
          facility_id: string
          id: string
          name: string
          sport_ids: string[]
        }
        Insert: {
          facility_id: string
          id?: string
          name: string
          sport_ids?: string[]
        }
        Update: {
          facility_id?: string
          id?: string
          name?: string
          sport_ids?: string[]
        }
        Relationships: [
          {
            foreignKeyName: "facility_courts_facility_id_fkey"
            columns: ["facility_id"]
            isOneToOne: false
            referencedRelation: "facilities"
            referencedColumns: ["id"]
          },
        ]
      }
      favorites: {
        Row: {
          created_at: string
          id: string
          target_id: string
          target_type: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          target_id: string
          target_type: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          target_id?: string
          target_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "favorites_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      match_events: {
        Row: {
          clock_seconds: number | null
          created_at: string
          created_by: string | null
          device: string | null
          id: string
          kind: string
          match_id: string
          match_team_id: string | null
          period: number | null
          value: Json
        }
        Insert: {
          clock_seconds?: number | null
          created_at?: string
          created_by?: string | null
          device?: string | null
          id?: string
          kind: string
          match_id: string
          match_team_id?: string | null
          period?: number | null
          value?: Json
        }
        Update: {
          clock_seconds?: number | null
          created_at?: string
          created_by?: string | null
          device?: string | null
          id?: string
          kind?: string
          match_id?: string
          match_team_id?: string | null
          period?: number | null
          value?: Json
        }
        Relationships: [
          {
            foreignKeyName: "match_events_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "match_events_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "matches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "match_events_match_team_id_fkey"
            columns: ["match_team_id"]
            isOneToOne: false
            referencedRelation: "match_teams"
            referencedColumns: ["id"]
          },
        ]
      }
      match_officials: {
        Row: {
          id: string
          match_id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          match_id: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          match_id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "match_officials_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "matches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "match_officials_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      match_periods: {
        Row: {
          ended_at: string | null
          id: string
          index: number
          label: string | null
          match_id: string
          started_at: string | null
        }
        Insert: {
          ended_at?: string | null
          id?: string
          index: number
          label?: string | null
          match_id: string
          started_at?: string | null
        }
        Update: {
          ended_at?: string | null
          id?: string
          index?: number
          label?: string | null
          match_id?: string
          started_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "match_periods_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "matches"
            referencedColumns: ["id"]
          },
        ]
      }
      match_players: {
        Row: {
          id: string
          match_id: string
          match_team_id: string
          name: string
          number: number | null
          on_court: boolean
          user_id: string | null
        }
        Insert: {
          id?: string
          match_id: string
          match_team_id: string
          name: string
          number?: number | null
          on_court?: boolean
          user_id?: string | null
        }
        Update: {
          id?: string
          match_id?: string
          match_team_id?: string
          name?: string
          number?: number | null
          on_court?: boolean
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "match_players_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "matches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "match_players_match_team_id_fkey"
            columns: ["match_team_id"]
            isOneToOne: false
            referencedRelation: "match_teams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "match_players_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      match_scores: {
        Row: {
          id: string
          match_id: string
          match_team_id: string
          period: number
          points: number
        }
        Insert: {
          id?: string
          match_id: string
          match_team_id: string
          period: number
          points?: number
        }
        Update: {
          id?: string
          match_id?: string
          match_team_id?: string
          period?: number
          points?: number
        }
        Relationships: [
          {
            foreignKeyName: "match_scores_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "matches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "match_scores_match_team_id_fkey"
            columns: ["match_team_id"]
            isOneToOne: false
            referencedRelation: "match_teams"
            referencedColumns: ["id"]
          },
        ]
      }
      match_teams: {
        Row: {
          color: string
          fouls: number
          id: string
          match_id: string
          name: string
          score: number
          side: string
          team_id: string | null
          timeouts_left: number
        }
        Insert: {
          color?: string
          fouls?: number
          id?: string
          match_id: string
          name: string
          score?: number
          side: string
          team_id?: string | null
          timeouts_left?: number
        }
        Update: {
          color?: string
          fouls?: number
          id?: string
          match_id?: string
          name?: string
          score?: number
          side?: string
          team_id?: string | null
          timeouts_left?: number
        }
        Relationships: [
          {
            foreignKeyName: "match_teams_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "matches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "match_teams_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      matches: {
        Row: {
          created_at: string
          created_by: string | null
          event_id: string | null
          facility_id: string | null
          id: string
          period: number
          sport_id: string
          starts_at: string | null
          status: Database["public"]["Enums"]["match_status"]
          tournament_id: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          event_id?: string | null
          facility_id?: string | null
          id?: string
          period?: number
          sport_id: string
          starts_at?: string | null
          status?: Database["public"]["Enums"]["match_status"]
          tournament_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          event_id?: string | null
          facility_id?: string | null
          id?: string
          period?: number
          sport_id?: string
          starts_at?: string | null
          status?: Database["public"]["Enums"]["match_status"]
          tournament_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "matches_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "matches_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "matches_facility_id_fkey"
            columns: ["facility_id"]
            isOneToOne: false
            referencedRelation: "facilities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "matches_sport_id_fkey"
            columns: ["sport_id"]
            isOneToOne: false
            referencedRelation: "sports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "matches_tournament_id_fkey"
            columns: ["tournament_id"]
            isOneToOne: false
            referencedRelation: "tournaments"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          body: string | null
          created_at: string
          id: string
          link: string | null
          read_at: string | null
          title: string
          type: string
          user_id: string
        }
        Insert: {
          body?: string | null
          created_at?: string
          id?: string
          link?: string | null
          read_at?: string | null
          title: string
          type: string
          user_id: string
        }
        Update: {
          body?: string | null
          created_at?: string
          id?: string
          link?: string | null
          read_at?: string | null
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      official_rule_sources: {
        Row: {
          created_at: string
          id: string
          source_url: string | null
          sport_id: string
          summary: string | null
          title: string
        }
        Insert: {
          created_at?: string
          id?: string
          source_url?: string | null
          sport_id: string
          summary?: string | null
          title: string
        }
        Update: {
          created_at?: string
          id?: string
          source_url?: string | null
          sport_id?: string
          summary?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "official_rule_sources_sport_id_fkey"
            columns: ["sport_id"]
            isOneToOne: false
            referencedRelation: "sports"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_transactions: {
        Row: {
          amount_yen: number
          created_at: string
          id: string
          kind: string
          payment_id: string
          raw: Json | null
        }
        Insert: {
          amount_yen: number
          created_at?: string
          id?: string
          kind: string
          payment_id: string
          raw?: Json | null
        }
        Update: {
          amount_yen?: number
          created_at?: string
          id?: string
          kind?: string
          payment_id?: string
          raw?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "payment_transactions_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
        ]
      }
      payments: {
        Row: {
          amount_yen: number
          created_at: string
          event_id: string | null
          id: string
          provider: string
          provider_ref: string | null
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          amount_yen: number
          created_at?: string
          event_id?: string | null
          id?: string
          provider?: string
          provider_ref?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount_yen?: number
          created_at?: string
          event_id?: string | null
          id?: string
          provider?: string
          provider_ref?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "payments_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          cancel_rate: number
          created_at: string
          display_name: string
          home_area: string | null
          id: string
          rating: number
          updated_at: string
          verified: boolean
        }
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          cancel_rate?: number
          created_at?: string
          display_name?: string
          home_area?: string | null
          id: string
          rating?: number
          updated_at?: string
          verified?: boolean
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          cancel_rate?: number
          created_at?: string
          display_name?: string
          home_area?: string | null
          id?: string
          rating?: number
          updated_at?: string
          verified?: boolean
        }
        Relationships: []
      }
      reports: {
        Row: {
          created_at: string
          detail: string | null
          id: string
          reason: string
          reporter_id: string
          status: string
          target_id: string
          target_type: string
        }
        Insert: {
          created_at?: string
          detail?: string | null
          id?: string
          reason: string
          reporter_id: string
          status?: string
          target_id: string
          target_type: string
        }
        Update: {
          created_at?: string
          detail?: string | null
          id?: string
          reason?: string
          reporter_id?: string
          status?: string
          target_id?: string
          target_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "reports_reporter_id_fkey"
            columns: ["reporter_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      reviews: {
        Row: {
          comment: string | null
          created_at: string
          event_id: string | null
          id: string
          rating: number
          reviewer_id: string
          target_user_id: string | null
        }
        Insert: {
          comment?: string | null
          created_at?: string
          event_id?: string | null
          id?: string
          rating: number
          reviewer_id: string
          target_user_id?: string | null
        }
        Update: {
          comment?: string | null
          created_at?: string
          event_id?: string | null
          id?: string
          rating?: number
          reviewer_id?: string
          target_user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "reviews_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_reviewer_id_fkey"
            columns: ["reviewer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_target_user_id_fkey"
            columns: ["target_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      rule_items: {
        Row: {
          id: string
          label: string
          local_value: string | null
          official_value: string | null
          ruleset_id: string
          sort_order: number
        }
        Insert: {
          id?: string
          label: string
          local_value?: string | null
          official_value?: string | null
          ruleset_id: string
          sort_order?: number
        }
        Update: {
          id?: string
          label?: string
          local_value?: string | null
          official_value?: string | null
          ruleset_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "rule_items_ruleset_id_fkey"
            columns: ["ruleset_id"]
            isOneToOne: false
            referencedRelation: "rulesets"
            referencedColumns: ["id"]
          },
        ]
      }
      rulesets: {
        Row: {
          based_on: string | null
          created_at: string
          id: string
          is_template: boolean
          name: string
          owner_id: string | null
          sport_id: string
          updated_at: string
        }
        Insert: {
          based_on?: string | null
          created_at?: string
          id?: string
          is_template?: boolean
          name: string
          owner_id?: string | null
          sport_id: string
          updated_at?: string
        }
        Update: {
          based_on?: string | null
          created_at?: string
          id?: string
          is_template?: boolean
          name?: string
          owner_id?: string | null
          sport_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "rulesets_based_on_fkey"
            columns: ["based_on"]
            isOneToOne: false
            referencedRelation: "official_rule_sources"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rulesets_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rulesets_sport_id_fkey"
            columns: ["sport_id"]
            isOneToOne: false
            referencedRelation: "sports"
            referencedColumns: ["id"]
          },
        ]
      }
      scoreboards: {
        Row: {
          clock_seconds: number
          id: string
          match_id: string
          running: boolean
          state: Json
          updated_at: string
        }
        Insert: {
          clock_seconds?: number
          id?: string
          match_id: string
          running?: boolean
          state?: Json
          updated_at?: string
        }
        Update: {
          clock_seconds?: number
          id?: string
          match_id?: string
          running?: boolean
          state?: Json
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "scoreboards_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: true
            referencedRelation: "matches"
            referencedColumns: ["id"]
          },
        ]
      }
      sport_positions: {
        Row: {
          code: string
          id: string
          name: string
          sport_id: string
        }
        Insert: {
          code: string
          id?: string
          name: string
          sport_id: string
        }
        Update: {
          code?: string
          id?: string
          name?: string
          sport_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sport_positions_sport_id_fkey"
            columns: ["sport_id"]
            isOneToOne: false
            referencedRelation: "sports"
            referencedColumns: ["id"]
          },
        ]
      }
      sports: {
        Row: {
          accent_color: string | null
          emoji: string | null
          id: string
          name: string
          sort_order: number
        }
        Insert: {
          accent_color?: string | null
          emoji?: string | null
          id: string
          name: string
          sort_order?: number
        }
        Update: {
          accent_color?: string | null
          emoji?: string | null
          id?: string
          name?: string
          sort_order?: number
        }
        Relationships: []
      }
      team_invitations: {
        Row: {
          created_at: string
          id: string
          invited_by: string
          invited_email: string | null
          invited_user_id: string | null
          status: string
          team_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          invited_by: string
          invited_email?: string | null
          invited_user_id?: string | null
          status?: string
          team_id: string
        }
        Update: {
          created_at?: string
          id?: string
          invited_by?: string
          invited_email?: string | null
          invited_user_id?: string | null
          status?: string
          team_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_invitations_invited_by_fkey"
            columns: ["invited_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_invitations_invited_user_id_fkey"
            columns: ["invited_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_invitations_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      team_members: {
        Row: {
          id: string
          joined_at: string
          position: string | null
          role: Database["public"]["Enums"]["app_role"]
          team_id: string
          user_id: string
        }
        Insert: {
          id?: string
          joined_at?: string
          position?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          team_id: string
          user_id: string
        }
        Update: {
          id?: string
          joined_at?: string
          position?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          team_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_members_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_members_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      team_messages: {
        Row: {
          body: string
          created_at: string
          id: string
          sender_id: string
          team_id: string
        }
        Insert: {
          body: string
          created_at?: string
          id?: string
          sender_id: string
          team_id: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          sender_id?: string
          team_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_messages_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_messages_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      team_roles: {
        Row: {
          id: string
          name: string
          permissions: string[]
          team_id: string
        }
        Insert: {
          id?: string
          name: string
          permissions?: string[]
          team_id: string
        }
        Update: {
          id?: string
          name?: string
          permissions?: string[]
          team_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_roles_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      teams: {
        Row: {
          created_at: string
          description: string | null
          founded_year: number | null
          id: string
          logo_url: string | null
          name: string
          owner_id: string
          sport_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          founded_year?: number | null
          id?: string
          logo_url?: string | null
          name: string
          owner_id: string
          sport_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          founded_year?: number | null
          id?: string
          logo_url?: string | null
          name?: string
          owner_id?: string
          sport_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "teams_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "teams_sport_id_fkey"
            columns: ["sport_id"]
            isOneToOne: false
            referencedRelation: "sports"
            referencedColumns: ["id"]
          },
        ]
      }
      tournament_groups: {
        Row: {
          id: string
          label: string
          tournament_id: string
        }
        Insert: {
          id?: string
          label: string
          tournament_id: string
        }
        Update: {
          id?: string
          label?: string
          tournament_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tournament_groups_tournament_id_fkey"
            columns: ["tournament_id"]
            isOneToOne: false
            referencedRelation: "tournaments"
            referencedColumns: ["id"]
          },
        ]
      }
      tournament_matches: {
        Row: {
          court: string | null
          group_id: string | null
          id: string
          match_id: string | null
          round: string | null
          scheduled_at: string | null
          tournament_id: string
        }
        Insert: {
          court?: string | null
          group_id?: string | null
          id?: string
          match_id?: string | null
          round?: string | null
          scheduled_at?: string | null
          tournament_id: string
        }
        Update: {
          court?: string | null
          group_id?: string | null
          id?: string
          match_id?: string | null
          round?: string | null
          scheduled_at?: string | null
          tournament_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tournament_matches_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "tournament_groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tournament_matches_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "matches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tournament_matches_tournament_id_fkey"
            columns: ["tournament_id"]
            isOneToOne: false
            referencedRelation: "tournaments"
            referencedColumns: ["id"]
          },
        ]
      }
      tournament_players: {
        Row: {
          id: string
          team_id: string | null
          tournament_id: string
          user_id: string
        }
        Insert: {
          id?: string
          team_id?: string | null
          tournament_id: string
          user_id: string
        }
        Update: {
          id?: string
          team_id?: string | null
          tournament_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tournament_players_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tournament_players_tournament_id_fkey"
            columns: ["tournament_id"]
            isOneToOne: false
            referencedRelation: "tournaments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tournament_players_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      tournament_standings: {
        Row: {
          diff: number
          group_id: string | null
          id: string
          lost: number
          played: number
          points: number
          rank: number | null
          team_id: string
          tournament_id: string
          won: number
        }
        Insert: {
          diff?: number
          group_id?: string | null
          id?: string
          lost?: number
          played?: number
          points?: number
          rank?: number | null
          team_id: string
          tournament_id: string
          won?: number
        }
        Update: {
          diff?: number
          group_id?: string | null
          id?: string
          lost?: number
          played?: number
          points?: number
          rank?: number | null
          team_id?: string
          tournament_id?: string
          won?: number
        }
        Relationships: [
          {
            foreignKeyName: "tournament_standings_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "tournament_groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tournament_standings_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tournament_standings_tournament_id_fkey"
            columns: ["tournament_id"]
            isOneToOne: false
            referencedRelation: "tournaments"
            referencedColumns: ["id"]
          },
        ]
      }
      tournament_teams: {
        Row: {
          group_label: string | null
          id: string
          seed: number | null
          team_id: string
          tournament_id: string
        }
        Insert: {
          group_label?: string | null
          id?: string
          seed?: number | null
          team_id: string
          tournament_id: string
        }
        Update: {
          group_label?: string | null
          id?: string
          seed?: number | null
          team_id?: string
          tournament_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tournament_teams_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tournament_teams_tournament_id_fkey"
            columns: ["tournament_id"]
            isOneToOne: false
            referencedRelation: "tournaments"
            referencedColumns: ["id"]
          },
        ]
      }
      tournaments: {
        Row: {
          created_at: string
          description: string | null
          entry_status: Database["public"]["Enums"]["entry_status"]
          facility_id: string | null
          format: Database["public"]["Enums"]["tournament_format"]
          id: string
          name: string
          organizer_id: string
          sport_id: string
          starts_on: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          entry_status?: Database["public"]["Enums"]["entry_status"]
          facility_id?: string | null
          format?: Database["public"]["Enums"]["tournament_format"]
          id?: string
          name: string
          organizer_id: string
          sport_id: string
          starts_on?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          entry_status?: Database["public"]["Enums"]["entry_status"]
          facility_id?: string | null
          format?: Database["public"]["Enums"]["tournament_format"]
          id?: string
          name?: string
          organizer_id?: string
          sport_id?: string
          starts_on?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tournaments_facility_id_fkey"
            columns: ["facility_id"]
            isOneToOne: false
            referencedRelation: "facilities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tournaments_organizer_id_fkey"
            columns: ["organizer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tournaments_sport_id_fkey"
            columns: ["sport_id"]
            isOneToOne: false
            referencedRelation: "sports"
            referencedColumns: ["id"]
          },
        ]
      }
      user_locations: {
        Row: {
          created_at: string
          id: string
          is_primary: boolean
          label: string
          lat: number | null
          lng: number | null
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          is_primary?: boolean
          label: string
          lat?: number | null
          lng?: number | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_primary?: boolean
          label?: string
          lat?: number | null
          lng?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_locations_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_sports: {
        Row: {
          level: Database["public"]["Enums"]["skill_level"]
          sport_id: string
          user_id: string
        }
        Insert: {
          level?: Database["public"]["Enums"]["skill_level"]
          sport_id: string
          user_id: string
        }
        Update: {
          level?: Database["public"]["Enums"]["skill_level"]
          sport_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_sports_sport_id_fkey"
            columns: ["sport_id"]
            isOneToOne: false
            referencedRelation: "sports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_sports_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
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
      app_role:
        | "system_admin"
        | "facility_admin"
        | "tournament_admin"
        | "event_organizer"
        | "team_owner"
        | "team_manager"
        | "scorekeeper"
        | "referee"
        | "player"
        | "participant"
        | "spectator"
      entry_status: "open" | "closed" | "ongoing" | "finished"
      gender_condition: "any" | "male" | "female" | "mixed"
      join_policy: "instant" | "approval"
      match_status: "scheduled" | "live" | "finished" | "cancelled"
      participation_status:
        | "pending"
        | "confirmed"
        | "checked_in"
        | "cancelled"
        | "no_show"
        | "finished"
      skill_level: "beginner" | "casual" | "intermediate" | "advanced"
      tournament_format: "tournament" | "league" | "group"
      visibility: "public" | "unlisted" | "private"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: [
        "system_admin",
        "facility_admin",
        "tournament_admin",
        "event_organizer",
        "team_owner",
        "team_manager",
        "scorekeeper",
        "referee",
        "player",
        "participant",
        "spectator",
      ],
      entry_status: ["open", "closed", "ongoing", "finished"],
      gender_condition: ["any", "male", "female", "mixed"],
      join_policy: ["instant", "approval"],
      match_status: ["scheduled", "live", "finished", "cancelled"],
      participation_status: [
        "pending",
        "confirmed",
        "checked_in",
        "cancelled",
        "no_show",
        "finished",
      ],
      skill_level: ["beginner", "casual", "intermediate", "advanced"],
      tournament_format: ["tournament", "league", "group"],
      visibility: ["public", "unlisted", "private"],
    },
  },
} as const
