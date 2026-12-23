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
      about_links: {
        Row: {
          active: boolean
          created_at: string
          icon: string
          id: string
          label: string
          link_type: string
          sort_order: number
          target: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          icon?: string
          id?: string
          label: string
          link_type?: string
          sort_order?: number
          target: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          icon?: string
          id?: string
          label?: string
          link_type?: string
          sort_order?: number
          target?: string
          updated_at?: string
        }
        Relationships: []
      }
      about_pages: {
        Row: {
          content: string
          created_at: string
          id: string
          published: boolean
          slug: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content?: string
          created_at?: string
          id?: string
          published?: boolean
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          published?: boolean
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      ad_banner_placements: {
        Row: {
          banner_id: string
          created_at: string
          placement: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          banner_id: string
          created_at?: string
          placement: string
          sort_order?: number
        }
        Update: {
          banner_id?: string
          created_at?: string
          placement?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "ad_banner_placements_banner_id_fkey"
            columns: ["banner_id"]
            isOneToOne: false
            referencedRelation: "ad_banners"
            referencedColumns: ["id"]
          },
        ]
      }
      ad_banner_stats_daily: {
        Row: {
          advertiser_name: string | null
          banner_id: string | null
          banner_name: string
          banner_ref: string
          clicks: number
          created_at: string
          day: string
          device: string
          id: string
          impressions: number
          placement: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          advertiser_name?: string | null
          banner_id?: string | null
          banner_name: string
          banner_ref: string
          clicks?: number
          created_at?: string
          day?: string
          device: string
          id?: string
          impressions?: number
          placement: string
          updated_at?: string
        }
        Update: {
          advertiser_name?: string | null
          banner_id?: string | null
          banner_name?: string
          banner_ref?: string
          clicks?: number
          created_at?: string
          day?: string
          device?: string
          id?: string
          impressions?: number
          placement?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ad_banner_stats_daily_banner_id_fkey"
            columns: ["banner_id"]
            isOneToOne: false
            referencedRelation: "ad_banners"
            referencedColumns: ["id"]
          },
        ]
      }
      ad_banners: {
        Row: {
          active: boolean
          alt_text: string | null
          created_at: string
          device_target: string
          ends_at: string | null
          id: string
          image_mobile_url: string | null
          image_url: string
          link_url: string | null
          mobile_fallback: string
          name: string
          placement: string | null
          sort_order: number
          sponsor: string | null
          sponsor_id: string | null
          starts_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          alt_text?: string | null
          created_at?: string
          device_target?: string
          ends_at?: string | null
          id?: string
          image_mobile_url?: string | null
          image_url: string
          link_url?: string | null
          mobile_fallback?: string
          name: string
          placement?: string | null
          sort_order?: number
          sponsor?: string | null
          sponsor_id?: string | null
          starts_at?: string | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          alt_text?: string | null
          created_at?: string
          device_target?: string
          ends_at?: string | null
          id?: string
          image_mobile_url?: string | null
          image_url?: string
          link_url?: string | null
          mobile_fallback?: string
          name?: string
          placement?: string | null
          sort_order?: number
          sponsor?: string | null
          sponsor_id?: string | null
          starts_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ad_banners_sponsor_id_fkey"
            columns: ["sponsor_id"]
            isOneToOne: false
            referencedRelation: "sponsors"
            referencedColumns: ["id"]
          },
        ]
      }
      asu26_results_links: {
        Row: {
          competition_date: string | null
          label: string
          link_status: string
          priority: string | null
          schedule_item_id: string | null
          source_competition_id: string
          source_state: string | null
          sync_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          competition_date?: string | null
          label?: string
          link_status?: string
          priority?: string | null
          schedule_item_id?: string | null
          source_competition_id: string
          source_state?: string | null
          sync_key: string
          updated_at?: string
        }
        Update: {
          competition_date?: string | null
          label?: string
          link_status?: string
          priority?: string | null
          schedule_item_id?: string | null
          source_competition_id?: string
          source_state?: string | null
          sync_key?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "asu26_results_links_schedule_item_id_fkey"
            columns: ["schedule_item_id"]
            isOneToOne: false
            referencedRelation: "schedule_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asu26_results_links_sync_key_fkey"
            columns: ["sync_key"]
            isOneToOne: false
            referencedRelation: "results_sync_state"
            referencedColumns: ["key"]
          },
        ]
      }
      club_hubs: {
        Row: {
          club_id: string
          country_code: string
          created_at: string
          id: string
        }
        ComputedFields: never
        Insert: {
          club_id: string
          country_code: string
          created_at?: string
          id?: string
        }
        Update: {
          club_id?: string
          country_code?: string
          created_at?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "club_hubs_club_id_fkey"
            columns: ["club_id"]
            isOneToOne: false
            referencedRelation: "clubs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "club_hubs_club_id_fkey"
            columns: ["club_id"]
            isOneToOne: false
            referencedRelation: "clubs_public"
            referencedColumns: ["id"]
          },
        ]
      }
      clubs: {
        Row: {
          address: string | null
          categories: string[]
          city: string | null
          coaches: NonNullable<Json>
          country_code: string
          cover_url: string | null
          created_at: string
          description: string | null
          email: string | null
          facebook_url: string | null
          featured: boolean
          founded_year: number | null
          gallery: string[]
          history: string | null
          id: string
          instagram_url: string | null
          logo_url: string | null
          name: string
          phone: string | null
          province: string | null
          published: boolean
          region_id: string | null
          school_type: string
          slug: string
          tiktok_url: string | null
          updated_at: string
          website: string | null
          youtube_url: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          categories?: string[]
          city?: string | null
          coaches?: NonNullable<Json>
          country_code?: string
          cover_url?: string | null
          created_at?: string
          description?: string | null
          email?: string | null
          facebook_url?: string | null
          featured?: boolean
          founded_year?: number | null
          gallery?: string[]
          history?: string | null
          id?: string
          instagram_url?: string | null
          logo_url?: string | null
          name: string
          phone?: string | null
          province?: string | null
          published?: boolean
          region_id?: string | null
          school_type?: string
          slug: string
          tiktok_url?: string | null
          updated_at?: string
          website?: string | null
          youtube_url?: string | null
        }
        Update: {
          address?: string | null
          categories?: string[]
          city?: string | null
          coaches?: NonNullable<Json>
          country_code?: string
          cover_url?: string | null
          created_at?: string
          description?: string | null
          email?: string | null
          facebook_url?: string | null
          featured?: boolean
          founded_year?: number | null
          gallery?: string[]
          history?: string | null
          id?: string
          instagram_url?: string | null
          logo_url?: string | null
          name?: string
          phone?: string | null
          province?: string | null
          published?: boolean
          region_id?: string | null
          school_type?: string
          slug?: string
          tiktok_url?: string | null
          updated_at?: string
          website?: string | null
          youtube_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "clubs_region_id_fkey"
            columns: ["region_id"]
            isOneToOne: false
            referencedRelation: "regions"
            referencedColumns: ["id"]
          },
        ]
      }
      collaborations: {
        Row: {
          category: string
          collaboration_md: string
          content_md: string
          cover_url: string
          created_at: string
          end_date: string | null
          entity: string
          entity_logo_url: string
          external_url: string
          featured_home: boolean
          flipbook_url: string
          gallery: NonNullable<Json>
          id: string
          objective_md: string
          pdf_url: string
          project_md: string
          published_at: string | null
          related_news: NonNullable<Json>
          result_md: string
          seo_description: string
          seo_title: string
          short_description: string
          slug: string
          sort_order: number
          start_date: string | null
          status: string
          title: string
          type: string
          updated_at: string
          video_url: string
          year: number
        }
        ComputedFields: never
        Insert: {
          category?: string
          collaboration_md?: string
          content_md?: string
          cover_url?: string
          created_at?: string
          end_date?: string | null
          entity?: string
          entity_logo_url?: string
          external_url?: string
          featured_home?: boolean
          flipbook_url?: string
          gallery?: NonNullable<Json>
          id?: string
          objective_md?: string
          pdf_url?: string
          project_md?: string
          published_at?: string | null
          related_news?: NonNullable<Json>
          result_md?: string
          seo_description?: string
          seo_title?: string
          short_description?: string
          slug: string
          sort_order?: number
          start_date?: string | null
          status?: string
          title: string
          type?: string
          updated_at?: string
          video_url?: string
          year?: number
        }
        Update: {
          category?: string
          collaboration_md?: string
          content_md?: string
          cover_url?: string
          created_at?: string
          end_date?: string | null
          entity?: string
          entity_logo_url?: string
          external_url?: string
          featured_home?: boolean
          flipbook_url?: string
          gallery?: NonNullable<Json>
          id?: string
          objective_md?: string
          pdf_url?: string
          project_md?: string
          published_at?: string | null
          related_news?: NonNullable<Json>
          result_md?: string
          seo_description?: string
          seo_title?: string
          short_description?: string
          slug?: string
          sort_order?: number
          start_date?: string | null
          status?: string
          title?: string
          type?: string
          updated_at?: string
          video_url?: string
          year?: number
        }
        Relationships: []
      }
      community_submission_logs: {
        Row: {
          action: string
          created_at: string
          details: NonNullable<Json>
          id: string
          submission_id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          submission_id: string
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          submission_id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "community_submission_logs_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "community_submissions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "community_submission_logs_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "community_submissions_public"
            referencedColumns: ["id"]
          },
        ]
      }
      community_submissions: {
        Row: {
          admin_notes: string | null
          country_code: string
          created_at: string
          declarations: NonNullable<Json>
          declarations_accepted_at: string | null
          declarations_version: string | null
          description: string
          email: string
          has_minors: boolean | null
          id: string
          image_paths: string[]
          image_urls: string[]
          links: string[]
          name: string
          news_id: string | null
          phone: string | null
          photo_credit: string | null
          retention_until: string | null
          status: string
          submission_type: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          country_code?: string
          created_at?: string
          declarations?: NonNullable<Json>
          declarations_accepted_at?: string | null
          declarations_version?: string | null
          description: string
          email: string
          has_minors?: boolean | null
          id?: string
          image_paths?: string[]
          image_urls?: string[]
          links?: string[]
          name: string
          news_id?: string | null
          phone?: string | null
          photo_credit?: string | null
          retention_until?: string | null
          status?: string
          submission_type?: string
          title: string
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          country_code?: string
          created_at?: string
          declarations?: NonNullable<Json>
          declarations_accepted_at?: string | null
          declarations_version?: string | null
          description?: string
          email?: string
          has_minors?: boolean | null
          id?: string
          image_paths?: string[]
          image_urls?: string[]
          links?: string[]
          name?: string
          news_id?: string | null
          phone?: string | null
          photo_credit?: string | null
          retention_until?: string | null
          status?: string
          submission_type?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      contributor_signups: {
        Row: {
          admin_notes: string | null
          club_or_federation: string | null
          country: string
          created_at: string
          email: string
          full_name: string
          id: string
          language: string
          message: string | null
          region: string | null
          role_type: string
          status: string
          topics: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          club_or_federation?: string | null
          country: string
          created_at?: string
          email: string
          full_name: string
          id?: string
          language?: string
          message?: string | null
          region?: string | null
          role_type?: string
          status?: string
          topics: string
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          club_or_federation?: string | null
          country?: string
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          language?: string
          message?: string | null
          region?: string | null
          role_type?: string
          status?: string
          topics?: string
          updated_at?: string
        }
        Relationships: []
      }
      countries: {
        Row: {
          accent_color_1: string | null
          accent_color_2: string | null
          accent_color_3: string | null
          active: boolean
          code: string
          created_at: string
          flag_url: string | null
          name: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accent_color_1?: string | null
          accent_color_2?: string | null
          accent_color_3?: string | null
          active?: boolean
          code: string
          created_at?: string
          flag_url?: string | null
          name: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          accent_color_1?: string | null
          accent_color_2?: string | null
          accent_color_3?: string | null
          active?: boolean
          code?: string
          created_at?: string
          flag_url?: string | null
          name?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      country_hubs: {
        Row: {
          accent_color: string | null
          active: boolean
          active_sections: NonNullable<Json>
          country_code: string
          created_at: string
          federation_name: string | null
          federation_url: string | null
          flag_url: string | null
          hero_image_url: string | null
          id: string
          name: string
          quick_links: NonNullable<Json>
          section_labels: NonNullable<Json>
          show_magazine: boolean
          sort_order: number
          tagline: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accent_color?: string | null
          active?: boolean
          active_sections?: NonNullable<Json>
          country_code: string
          created_at?: string
          federation_name?: string | null
          federation_url?: string | null
          flag_url?: string | null
          hero_image_url?: string | null
          id?: string
          name: string
          quick_links?: NonNullable<Json>
          section_labels?: NonNullable<Json>
          show_magazine?: boolean
          sort_order?: number
          tagline?: string | null
          updated_at?: string
        }
        Update: {
          accent_color?: string | null
          active?: boolean
          active_sections?: NonNullable<Json>
          country_code?: string
          created_at?: string
          federation_name?: string | null
          federation_url?: string | null
          flag_url?: string | null
          hero_image_url?: string | null
          id?: string
          name?: string
          quick_links?: NonNullable<Json>
          section_labels?: NonNullable<Json>
          show_magazine?: boolean
          sort_order?: number
          tagline?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      csp_reports: {
        Row: {
          blocked_uri: string | null
          created_at: string
          disposition: string | null
          document_uri: string | null
          effective_directive: string | null
          id: string
          raw: NonNullable<Json>
          user_agent: string | null
          violated_directive: string | null
        }
        ComputedFields: never
        Insert: {
          blocked_uri?: string | null
          created_at?: string
          disposition?: string | null
          document_uri?: string | null
          effective_directive?: string | null
          id?: string
          raw?: NonNullable<Json>
          user_agent?: string | null
          violated_directive?: string | null
        }
        Update: {
          blocked_uri?: string | null
          created_at?: string
          disposition?: string | null
          document_uri?: string | null
          effective_directive?: string | null
          id?: string
          raw?: NonNullable<Json>
          user_agent?: string | null
          violated_directive?: string | null
        }
        Relationships: []
      }
      editor_countries: {
        Row: {
          country_code: string
          created_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          country_code: string
          created_at?: string
          user_id: string
        }
        Update: {
          country_code?: string
          created_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "editor_countries_country_code_fkey"
            columns: ["country_code"]
            isOneToOne: false
            referencedRelation: "countries"
            referencedColumns: ["code"]
          },
        ]
      }
      editor_permissions: {
        Row: {
          can_create: boolean
          can_delete: boolean
          can_edit: boolean
          can_publish: boolean
          created_at: string
          id: string
          section: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          can_create?: boolean
          can_delete?: boolean
          can_edit?: boolean
          can_publish?: boolean
          created_at?: string
          id?: string
          section: string
          updated_at?: string
          user_id: string
        }
        Update: {
          can_create?: boolean
          can_delete?: boolean
          can_edit?: boolean
          can_publish?: boolean
          created_at?: string
          id?: string
          section?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      event_change_log: {
        Row: {
          action: string
          actor_id: string | null
          changed_fields: NonNullable<Json>
          created_at: string
          event_id: string
          event_slug: string | null
          id: string
          new_snapshot: Json | null
          old_snapshot: Json | null
          source: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          changed_fields?: NonNullable<Json>
          created_at?: string
          event_id: string
          event_slug?: string | null
          id?: string
          new_snapshot?: Json | null
          old_snapshot?: Json | null
          source?: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          changed_fields?: NonNullable<Json>
          created_at?: string
          event_id?: string
          event_slug?: string | null
          id?: string
          new_snapshot?: Json | null
          old_snapshot?: Json | null
          source?: string
        }
        Relationships: []
      }
      event_clubs: {
        Row: {
          club_id: string
          created_at: string
          event_id: string
          role: string
        }
        ComputedFields: never
        Insert: {
          club_id: string
          created_at?: string
          event_id: string
          role?: string
        }
        Update: {
          club_id?: string
          created_at?: string
          event_id?: string
          role?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_clubs_club_id_fkey"
            columns: ["club_id"]
            isOneToOne: false
            referencedRelation: "clubs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_clubs_club_id_fkey"
            columns: ["club_id"]
            isOneToOne: false
            referencedRelation: "clubs_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_clubs_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      event_federations: {
        Row: {
          created_at: string
          event_id: string
          federation_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_id: string
          federation_id: string
        }
        Update: {
          created_at?: string
          event_id?: string
          federation_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_federations_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_federations_federation_id_fkey"
            columns: ["federation_id"]
            isOneToOne: false
            referencedRelation: "federations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_federations_federation_id_fkey"
            columns: ["federation_id"]
            isOneToOne: false
            referencedRelation: "federations_public"
            referencedColumns: ["id"]
          },
        ]
      }
      event_skaters: {
        Row: {
          created_at: string
          event_id: string
          skater_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_id: string
          skater_id: string
        }
        Update: {
          created_at?: string
          event_id?: string
          skater_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_skaters_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_skaters_skater_id_fkey"
            columns: ["skater_id"]
            isOneToOne: false
            referencedRelation: "skaters"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          archived_at: string | null
          archived_by: string | null
          banner_url: string | null
          categories: string[]
          city: string | null
          converted_result_event_id: string | null
          convocatoria_pdf_name: string | null
          convocatoria_pdf_url: string | null
          country_code: string
          cover_url: string | null
          created_at: string
          description: string | null
          end_date: string | null
          event_type: string | null
          facebook_url: string | null
          gallery: string[]
          id: string
          instagram_url: string | null
          is_featured: boolean
          live_center_enabled: boolean
          location: string | null
          logo_url: string | null
          name: string
          organizer: string | null
          provider_event_ref: string | null
          published: boolean
          region_id: string | null
          registration_url: string | null
          results_provider: string
          scope: string
          season: string | null
          show_in_calendar: boolean
          show_in_home: boolean
          show_in_results: boolean
          slug: string
          sort_order: number
          start_date: string
          status: Database["public"]["Enums"]["live_center_status"]
          streaming_url: string | null
          updated_at: string
          venue: string | null
          website_url: string | null
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          archived_by?: string | null
          banner_url?: string | null
          categories?: string[]
          city?: string | null
          converted_result_event_id?: string | null
          convocatoria_pdf_name?: string | null
          convocatoria_pdf_url?: string | null
          country_code?: string
          cover_url?: string | null
          created_at?: string
          description?: string | null
          end_date?: string | null
          event_type?: string | null
          facebook_url?: string | null
          gallery?: string[]
          id?: string
          instagram_url?: string | null
          is_featured?: boolean
          live_center_enabled?: boolean
          location?: string | null
          logo_url?: string | null
          name: string
          organizer?: string | null
          provider_event_ref?: string | null
          published?: boolean
          region_id?: string | null
          registration_url?: string | null
          results_provider?: string
          scope?: string
          season?: string | null
          show_in_calendar?: boolean
          show_in_home?: boolean
          show_in_results?: boolean
          slug: string
          sort_order?: number
          start_date: string
          status?: Database["public"]["Enums"]["live_center_status"]
          streaming_url?: string | null
          updated_at?: string
          venue?: string | null
          website_url?: string | null
        }
        Update: {
          archived_at?: string | null
          archived_by?: string | null
          banner_url?: string | null
          categories?: string[]
          city?: string | null
          converted_result_event_id?: string | null
          convocatoria_pdf_name?: string | null
          convocatoria_pdf_url?: string | null
          country_code?: string
          cover_url?: string | null
          created_at?: string
          description?: string | null
          end_date?: string | null
          event_type?: string | null
          facebook_url?: string | null
          gallery?: string[]
          id?: string
          instagram_url?: string | null
          is_featured?: boolean
          live_center_enabled?: boolean
          location?: string | null
          logo_url?: string | null
          name?: string
          organizer?: string | null
          provider_event_ref?: string | null
          published?: boolean
          region_id?: string | null
          registration_url?: string | null
          results_provider?: string
          scope?: string
          season?: string | null
          show_in_calendar?: boolean
          show_in_home?: boolean
          show_in_results?: boolean
          slug?: string
          sort_order?: number
          start_date?: string
          status?: Database["public"]["Enums"]["live_center_status"]
          streaming_url?: string | null
          updated_at?: string
          venue?: string | null
          website_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "events_converted_result_event_id_fkey"
            columns: ["converted_result_event_id"]
            isOneToOne: false
            referencedRelation: "result_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_region_id_fkey"
            columns: ["region_id"]
            isOneToOne: false
            referencedRelation: "regions"
            referencedColumns: ["id"]
          },
        ]
      }
      federation_documents: {
        Row: {
          created_at: string
          description: string | null
          doc_type: string
          federation_id: string
          file_url: string
          id: string
          published_at: string
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          doc_type?: string
          federation_id: string
          file_url: string
          id?: string
          published_at?: string
          title: string
        }
        Update: {
          created_at?: string
          description?: string | null
          doc_type?: string
          federation_id?: string
          file_url?: string
          id?: string
          published_at?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "federation_documents_federation_id_fkey"
            columns: ["federation_id"]
            isOneToOne: false
            referencedRelation: "federations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "federation_documents_federation_id_fkey"
            columns: ["federation_id"]
            isOneToOne: false
            referencedRelation: "federations_public"
            referencedColumns: ["id"]
          },
        ]
      }
      federation_hubs: {
        Row: {
          country_code: string
          created_at: string
          federation_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          country_code: string
          created_at?: string
          federation_id: string
          id?: string
        }
        Update: {
          country_code?: string
          created_at?: string
          federation_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "federation_hubs_federation_id_fkey"
            columns: ["federation_id"]
            isOneToOne: false
            referencedRelation: "federations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "federation_hubs_federation_id_fkey"
            columns: ["federation_id"]
            isOneToOne: false
            referencedRelation: "federations_public"
            referencedColumns: ["id"]
          },
        ]
      }
      federations: {
        Row: {
          address: string | null
          city: string | null
          country_code: string
          cover_url: string | null
          created_at: string
          description: string | null
          email: string | null
          fax: string | null
          featured: boolean
          founded_year: number | null
          id: string
          logo_url: string | null
          name: string
          parent_id: string | null
          phone: string | null
          president: string | null
          published: boolean
          region_code: string | null
          region_name: string | null
          short_name: string | null
          slug: string
          social: NonNullable<Json>
          type: string
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          city?: string | null
          country_code?: string
          cover_url?: string | null
          created_at?: string
          description?: string | null
          email?: string | null
          fax?: string | null
          featured?: boolean
          founded_year?: number | null
          id?: string
          logo_url?: string | null
          name: string
          parent_id?: string | null
          phone?: string | null
          president?: string | null
          published?: boolean
          region_code?: string | null
          region_name?: string | null
          short_name?: string | null
          slug: string
          social?: NonNullable<Json>
          type?: string
          updated_at?: string
          website?: string | null
        }
        Update: {
          address?: string | null
          city?: string | null
          country_code?: string
          cover_url?: string | null
          created_at?: string
          description?: string | null
          email?: string | null
          fax?: string | null
          featured?: boolean
          founded_year?: number | null
          id?: string
          logo_url?: string | null
          name?: string
          parent_id?: string | null
          phone?: string | null
          president?: string | null
          published?: boolean
          region_code?: string | null
          region_name?: string | null
          short_name?: string | null
          slug?: string
          social?: NonNullable<Json>
          type?: string
          updated_at?: string
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "federations_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "federations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "federations_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "federations_public"
            referencedColumns: ["id"]
          },
        ]
      }
      hall_of_fame: {
        Row: {
          achievements: NonNullable<Json>
          bio: string | null
          birth_date: string | null
          birth_place: string | null
          birth_year: number | null
          career_years: string | null
          club: string | null
          clubs_history: NonNullable<Json>
          country_code: string
          cover_url: string | null
          created_at: string
          death_year: number | null
          full_name: string
          gallery: NonNullable<Json>
          highlights: NonNullable<Json>
          id: string
          induction_year: number | null
          national_team: string | null
          nationality: string | null
          nickname: string | null
          photo_url: string | null
          published: boolean
          slug: string
          social: NonNullable<Json>
          sort_order: number
          specialty: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          achievements?: NonNullable<Json>
          bio?: string | null
          birth_date?: string | null
          birth_place?: string | null
          birth_year?: number | null
          career_years?: string | null
          club?: string | null
          clubs_history?: NonNullable<Json>
          country_code?: string
          cover_url?: string | null
          created_at?: string
          death_year?: number | null
          full_name: string
          gallery?: NonNullable<Json>
          highlights?: NonNullable<Json>
          id?: string
          induction_year?: number | null
          national_team?: string | null
          nationality?: string | null
          nickname?: string | null
          photo_url?: string | null
          published?: boolean
          slug: string
          social?: NonNullable<Json>
          sort_order?: number
          specialty?: string | null
          updated_at?: string
        }
        Update: {
          achievements?: NonNullable<Json>
          bio?: string | null
          birth_date?: string | null
          birth_place?: string | null
          birth_year?: number | null
          career_years?: string | null
          club?: string | null
          clubs_history?: NonNullable<Json>
          country_code?: string
          cover_url?: string | null
          created_at?: string
          death_year?: number | null
          full_name?: string
          gallery?: NonNullable<Json>
          highlights?: NonNullable<Json>
          id?: string
          induction_year?: number | null
          national_team?: string | null
          nationality?: string | null
          nickname?: string | null
          photo_url?: string | null
          published?: boolean
          slug?: string
          social?: NonNullable<Json>
          sort_order?: number
          specialty?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      home_modules: {
        Row: {
          id: string
          key: string
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          key: string
          updated_at?: string
          value: string
        }
        Update: {
          id?: string
          key?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      home_standings_groups: {
        Row: {
          autoplay: boolean
          competition_group: string
          created_at: string
          display_order: number
          division_name: string
          full_url: string | null
          id: string
          max_cards: number
          season: string
          subtitle: string | null
          title: string | null
          updated_at: string
          visible: boolean
        }
        ComputedFields: never
        Insert: {
          autoplay?: boolean
          competition_group: string
          created_at?: string
          display_order?: number
          division_name: string
          full_url?: string | null
          id?: string
          max_cards?: number
          season?: string
          subtitle?: string | null
          title?: string | null
          updated_at?: string
          visible?: boolean
        }
        Update: {
          autoplay?: boolean
          competition_group?: string
          created_at?: string
          display_order?: number
          division_name?: string
          full_url?: string | null
          id?: string
          max_cards?: number
          season?: string
          subtitle?: string | null
          title?: string | null
          updated_at?: string
          visible?: boolean
        }
        Relationships: []
      }
      home_standings_rows: {
        Row: {
          club_logo: string | null
          club_name: string
          created_at: string
          full_url: string | null
          group_id: string
          id: string
          points: number
          position: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          club_logo?: string | null
          club_name: string
          created_at?: string
          full_url?: string | null
          group_id: string
          id?: string
          points?: number
          position?: number
          updated_at?: string
        }
        Update: {
          club_logo?: string | null
          club_name?: string
          created_at?: string
          full_url?: string | null
          group_id?: string
          id?: string
          points?: number
          position?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "home_standings_rows_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "home_standings_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      interviews: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          content: string | null
          country_code: string
          cover_crops: NonNullable<Json>
          cover_display_mode: string
          cover_url: string | null
          created_at: string
          created_by: string | null
          excerpt: string | null
          gallery: NonNullable<Json>
          hub_countries: string[]
          id: string
          interview_date: string
          interviewee_bio: string | null
          interviewee_name: string
          meta_description: string | null
          og_image_url: string | null
          photos: NonNullable<Json>
          published: boolean
          published_at: string | null
          published_by: string | null
          review_feedback: string | null
          seo_title: string | null
          slug: string
          sort_order: number
          status: Database["public"]["Enums"]["post_status"]
          submitted_at: string | null
          subtitle: string | null
          title: string
          updated_at: string
          video_embed_url: string | null
          video_poster_url: string | null
          video_url: string | null
          zone_city_id: string | null
          zone_region_id: string | null
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          content?: string | null
          country_code?: string
          cover_crops?: NonNullable<Json>
          cover_display_mode?: string
          cover_url?: string | null
          created_at?: string
          created_by?: string | null
          excerpt?: string | null
          gallery?: NonNullable<Json>
          hub_countries?: string[]
          id?: string
          interview_date: string
          interviewee_bio?: string | null
          interviewee_name: string
          meta_description?: string | null
          og_image_url?: string | null
          photos?: NonNullable<Json>
          published?: boolean
          published_at?: string | null
          published_by?: string | null
          review_feedback?: string | null
          seo_title?: string | null
          slug: string
          sort_order?: number
          status?: Database["public"]["Enums"]["post_status"]
          submitted_at?: string | null
          subtitle?: string | null
          title: string
          updated_at?: string
          video_embed_url?: string | null
          video_poster_url?: string | null
          video_url?: string | null
          zone_city_id?: string | null
          zone_region_id?: string | null
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          content?: string | null
          country_code?: string
          cover_crops?: NonNullable<Json>
          cover_display_mode?: string
          cover_url?: string | null
          created_at?: string
          created_by?: string | null
          excerpt?: string | null
          gallery?: NonNullable<Json>
          hub_countries?: string[]
          id?: string
          interview_date?: string
          interviewee_bio?: string | null
          interviewee_name?: string
          meta_description?: string | null
          og_image_url?: string | null
          photos?: NonNullable<Json>
          published?: boolean
          published_at?: string | null
          published_by?: string | null
          review_feedback?: string | null
          seo_title?: string | null
          slug?: string
          sort_order?: number
          status?: Database["public"]["Enums"]["post_status"]
          submitted_at?: string | null
          subtitle?: string | null
          title?: string
          updated_at?: string
          video_embed_url?: string | null
          video_poster_url?: string | null
          video_url?: string | null
          zone_city_id?: string | null
          zone_region_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "interviews_zone_city_id_fkey"
            columns: ["zone_city_id"]
            isOneToOne: false
            referencedRelation: "territory_zones"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "interviews_zone_region_id_fkey"
            columns: ["zone_region_id"]
            isOneToOne: false
            referencedRelation: "territory_zones"
            referencedColumns: ["id"]
          },
        ]
      }
      league_rounds: {
        Row: {
          city: string | null
          created_at: string
          event_date: string | null
          gallery: string[]
          id: string
          map_url: string | null
          name: string
          notes: string | null
          pdf_url: string | null
          poster_url: string | null
          published: boolean
          round_number: number
          season_id: string
          sort_order: number
          status: Database["public"]["Enums"]["live_center_status"]
          summary_news_id: string | null
          updated_at: string
          venue: string | null
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          created_at?: string
          event_date?: string | null
          gallery?: string[]
          id?: string
          map_url?: string | null
          name: string
          notes?: string | null
          pdf_url?: string | null
          poster_url?: string | null
          published?: boolean
          round_number: number
          season_id: string
          sort_order?: number
          status?: Database["public"]["Enums"]["live_center_status"]
          summary_news_id?: string | null
          updated_at?: string
          venue?: string | null
          video_url?: string | null
        }
        Update: {
          city?: string | null
          created_at?: string
          event_date?: string | null
          gallery?: string[]
          id?: string
          map_url?: string | null
          name?: string
          notes?: string | null
          pdf_url?: string | null
          poster_url?: string | null
          published?: boolean
          round_number?: number
          season_id?: string
          sort_order?: number
          status?: Database["public"]["Enums"]["live_center_status"]
          summary_news_id?: string | null
          updated_at?: string
          venue?: string | null
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "league_rounds_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "league_seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      league_seasons: {
        Row: {
          country_code: string
          created_at: string
          id: string
          is_current: boolean
          name: string
          published: boolean
          slug: string
          sort_order: number
          updated_at: string
          year_label: string | null
        }
        ComputedFields: never
        Insert: {
          country_code?: string
          created_at?: string
          id?: string
          is_current?: boolean
          name: string
          published?: boolean
          slug: string
          sort_order?: number
          updated_at?: string
          year_label?: string | null
        }
        Update: {
          country_code?: string
          created_at?: string
          id?: string
          is_current?: boolean
          name?: string
          published?: boolean
          slug?: string
          sort_order?: number
          updated_at?: string
          year_label?: string | null
        }
        Relationships: []
      }
      league_standings: {
        Row: {
          athlete_name: string | null
          category: string | null
          club: string | null
          created_at: string
          gender: string | null
          group_name: string | null
          id: string
          podiums: number
          point_diff: number | null
          points: number
          position: number
          published: boolean
          rounds_played: number
          season_id: string
          updated_at: string
          wins: number
        }
        ComputedFields: never
        Insert: {
          athlete_name?: string | null
          category?: string | null
          club?: string | null
          created_at?: string
          gender?: string | null
          group_name?: string | null
          id?: string
          podiums?: number
          point_diff?: number | null
          points?: number
          position?: number
          published?: boolean
          rounds_played?: number
          season_id: string
          updated_at?: string
          wins?: number
        }
        Update: {
          athlete_name?: string | null
          category?: string | null
          club?: string | null
          created_at?: string
          gender?: string | null
          group_name?: string | null
          id?: string
          podiums?: number
          point_diff?: number | null
          points?: number
          position?: number
          published?: boolean
          rounds_played?: number
          season_id?: string
          updated_at?: string
          wins?: number
        }
        Relationships: [
          {
            foreignKeyName: "league_standings_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "league_seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      legal_pages: {
        Row: {
          content: string
          created_at: string
          id: string
          slug: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content?: string
          created_at?: string
          id?: string
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      live_results: {
        Row: {
          athlete_name: string
          bib: string | null
          category: string | null
          club: string | null
          country: string | null
          created_at: string
          distance: string | null
          event_name: string
          event_slug: string | null
          external_ref: string | null
          featured_in_live_center: boolean
          federation: string | null
          gap: string | null
          gender: string | null
          home_sort_order: number
          id: string
          is_highlighted: boolean
          news_id: string | null
          notes: string | null
          points: number | null
          position: number
          published: boolean
          race: string | null
          race_time: string | null
          record_mark: string | null
          result_event_id: string | null
          result_status: string
          round: string | null
          schedule_item_id: string | null
          sort_order: number
          source: string
          source_competition_id: string | null
          source_missing_passes: number
          source_result_id: string | null
          status: Database["public"]["Enums"]["live_result_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          athlete_name?: string
          bib?: string | null
          category?: string | null
          club?: string | null
          country?: string | null
          created_at?: string
          distance?: string | null
          event_name: string
          event_slug?: string | null
          external_ref?: string | null
          featured_in_live_center?: boolean
          federation?: string | null
          gap?: string | null
          gender?: string | null
          home_sort_order?: number
          id?: string
          is_highlighted?: boolean
          news_id?: string | null
          notes?: string | null
          points?: number | null
          position?: number
          published?: boolean
          race?: string | null
          race_time?: string | null
          record_mark?: string | null
          result_event_id?: string | null
          result_status?: string
          round?: string | null
          schedule_item_id?: string | null
          sort_order?: number
          source?: string
          source_competition_id?: string | null
          source_missing_passes?: number
          source_result_id?: string | null
          status?: Database["public"]["Enums"]["live_result_status"]
          updated_at?: string
        }
        Update: {
          athlete_name?: string
          bib?: string | null
          category?: string | null
          club?: string | null
          country?: string | null
          created_at?: string
          distance?: string | null
          event_name?: string
          event_slug?: string | null
          external_ref?: string | null
          featured_in_live_center?: boolean
          federation?: string | null
          gap?: string | null
          gender?: string | null
          home_sort_order?: number
          id?: string
          is_highlighted?: boolean
          news_id?: string | null
          notes?: string | null
          points?: number | null
          position?: number
          published?: boolean
          race?: string | null
          race_time?: string | null
          record_mark?: string | null
          result_event_id?: string | null
          result_status?: string
          round?: string | null
          schedule_item_id?: string | null
          sort_order?: number
          source?: string
          source_competition_id?: string | null
          source_missing_passes?: number
          source_result_id?: string | null
          status?: Database["public"]["Enums"]["live_result_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "live_results_news_id_fkey"
            columns: ["news_id"]
            isOneToOne: false
            referencedRelation: "news"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "live_results_result_event_id_fkey"
            columns: ["result_event_id"]
            isOneToOne: false
            referencedRelation: "result_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "live_results_schedule_item_id_fkey"
            columns: ["schedule_item_id"]
            isOneToOne: false
            referencedRelation: "schedule_items"
            referencedColumns: ["id"]
          },
        ]
      }
      live_stream: {
        Row: {
          autoplay: boolean
          created_at: string
          embed_url: string | null
          id: string
          is_active: boolean
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          autoplay?: boolean
          created_at?: string
          embed_url?: string | null
          id?: string
          is_active?: boolean
          title?: string
          updated_at?: string
        }
        Update: {
          autoplay?: boolean
          created_at?: string
          embed_url?: string | null
          id?: string
          is_active?: boolean
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      live_timeline: {
        Row: {
          created_at: string
          entry_type: string
          event_id: string | null
          id: string
          message: string
          occurred_at: string
          published: boolean
          result_event_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          entry_type?: string
          event_id?: string | null
          id?: string
          message: string
          occurred_at?: string
          published?: boolean
          result_event_id?: string | null
        }
        Update: {
          created_at?: string
          entry_type?: string
          event_id?: string | null
          id?: string
          message?: string
          occurred_at?: string
          published?: boolean
          result_event_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "live_timeline_result_event_id_fkey"
            columns: ["result_event_id"]
            isOneToOne: false
            referencedRelation: "result_events"
            referencedColumns: ["id"]
          },
        ]
      }
      magazine_purchases: {
        Row: {
          amount_paid: number
          id: string
          magazine_id: string
          payment_id: string | null
          purchased_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_paid?: number
          id?: string
          magazine_id: string
          payment_id?: string | null
          purchased_at?: string
          user_id: string
        }
        Update: {
          amount_paid?: number
          id?: string
          magazine_id?: string
          payment_id?: string | null
          purchased_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "magazine_purchases_magazine_id_fkey"
            columns: ["magazine_id"]
            isOneToOne: false
            referencedRelation: "magazines"
            referencedColumns: ["id"]
          },
        ]
      }
      magazine_reads: {
        Row: {
          first_read_at: string
          id: string
          last_read_at: string
          magazine_id: string
          read_count: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          first_read_at?: string
          id?: string
          last_read_at?: string
          magazine_id: string
          read_count?: number
          user_id: string
        }
        Update: {
          first_read_at?: string
          id?: string
          last_read_at?: string
          magazine_id?: string
          read_count?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "magazine_reads_magazine_id_fkey"
            columns: ["magazine_id"]
            isOneToOne: false
            referencedRelation: "magazines"
            referencedColumns: ["id"]
          },
        ]
      }
      magazines: {
        Row: {
          country: string
          cover_image_url: string | null
          cover_url: string | null
          created_at: string
          description: string | null
          edition_date: string
          edition_number: number | null
          id: string
          is_active: boolean
          is_free: boolean
          issue_number: string | null
          pdf_url: string | null
          price: number
          public_access: boolean
          published: boolean
          read_url: string | null
          slug: string
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          country?: string
          cover_image_url?: string | null
          cover_url?: string | null
          created_at?: string
          description?: string | null
          edition_date: string
          edition_number?: number | null
          id?: string
          is_active?: boolean
          is_free?: boolean
          issue_number?: string | null
          pdf_url?: string | null
          price?: number
          public_access?: boolean
          published?: boolean
          read_url?: string | null
          slug: string
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          country?: string
          cover_image_url?: string | null
          cover_url?: string | null
          created_at?: string
          description?: string | null
          edition_date?: string
          edition_number?: number | null
          id?: string
          is_active?: boolean
          is_free?: boolean
          issue_number?: string | null
          pdf_url?: string | null
          price?: number
          public_access?: boolean
          published?: boolean
          read_url?: string | null
          slug?: string
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      medal_standings: {
        Row: {
          bronze: number
          country_code: string | null
          country_name: string
          created_at: string
          discipline: string
          flag_url: string | null
          gold: number
          id: string
          published: boolean
          silver: number
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bronze?: number
          country_code?: string | null
          country_name: string
          created_at?: string
          discipline?: string
          flag_url?: string | null
          gold?: number
          id?: string
          published?: boolean
          silver?: number
          sort_order?: number
          updated_at?: string
        }
        Update: {
          bronze?: number
          country_code?: string | null
          country_name?: string
          created_at?: string
          discipline?: string
          flag_url?: string | null
          gold?: number
          id?: string
          published?: boolean
          silver?: number
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      mvp_awards: {
        Row: {
          category_age: string | null
          club: string | null
          country_code: string
          created_at: string
          full_name: string
          gender: Database["public"]["Enums"]["mvp_gender"]
          id: string
          merit: string | null
          photo_url: string | null
          points: number
          position: number
          previous_position: number | null
          published: boolean
          region: string | null
          season_id: string
          skater_id: string | null
          tier: Database["public"]["Enums"]["mvp_tier"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category_age?: string | null
          club?: string | null
          country_code?: string
          created_at?: string
          full_name: string
          gender: Database["public"]["Enums"]["mvp_gender"]
          id?: string
          merit?: string | null
          photo_url?: string | null
          points?: number
          position: number
          previous_position?: number | null
          published?: boolean
          region?: string | null
          season_id: string
          skater_id?: string | null
          tier: Database["public"]["Enums"]["mvp_tier"]
          updated_at?: string
        }
        Update: {
          category_age?: string | null
          club?: string | null
          country_code?: string
          created_at?: string
          full_name?: string
          gender?: Database["public"]["Enums"]["mvp_gender"]
          id?: string
          merit?: string | null
          photo_url?: string | null
          points?: number
          position?: number
          previous_position?: number | null
          published?: boolean
          region?: string | null
          season_id?: string
          skater_id?: string | null
          tier?: Database["public"]["Enums"]["mvp_tier"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "mvp_awards_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "mvp_seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      mvp_seasons: {
        Row: {
          created_at: string
          id: string
          is_current: boolean
          label: string
          updated_at: string
          year: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_current?: boolean
          label: string
          updated_at?: string
          year: number
        }
        Update: {
          created_at?: string
          id?: string
          is_current?: boolean
          label?: string
          updated_at?: string
          year?: number
        }
        Relationships: []
      }
      news: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          author: string
          category_id: string | null
          competition_tag: string | null
          content: string | null
          content_blocks: NonNullable<Json>
          content_kind: string | null
          country_code: string
          created_at: string
          created_by: string | null
          excerpt: string | null
          featured: boolean
          gallery: string[]
          hero_display_mode: string
          hero_order: number
          id: string
          image_crops: NonNullable<Json>
          image_url: string | null
          legacy_tag: string | null
          live_active: boolean
          live_end_at: string | null
          live_event_id: string | null
          live_start_at: string | null
          published: boolean
          published_at: string
          published_by: string | null
          read_minutes: number | null
          review_feedback: string | null
          section_id: string | null
          slug: string
          special_slug: string | null
          status: Database["public"]["Enums"]["post_status"]
          submitted_at: string | null
          title: string
          updated_at: string
          video_embed_url: string | null
          video_poster_url: string | null
          video_url: string | null
          views_count: number
          writer_id: string | null
          zone_city_id: string | null
          zone_region_id: string | null
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          author?: string
          category_id?: string | null
          competition_tag?: string | null
          content?: string | null
          content_blocks?: NonNullable<Json>
          content_kind?: string | null
          country_code?: string
          created_at?: string
          created_by?: string | null
          excerpt?: string | null
          featured?: boolean
          gallery?: string[]
          hero_display_mode?: string
          hero_order?: number
          id?: string
          image_crops?: NonNullable<Json>
          image_url?: string | null
          legacy_tag?: string | null
          live_active?: boolean
          live_end_at?: string | null
          live_event_id?: string | null
          live_start_at?: string | null
          published?: boolean
          published_at?: string
          published_by?: string | null
          read_minutes?: number | null
          review_feedback?: string | null
          section_id?: string | null
          slug: string
          special_slug?: string | null
          status?: Database["public"]["Enums"]["post_status"]
          submitted_at?: string | null
          title: string
          updated_at?: string
          video_embed_url?: string | null
          video_poster_url?: string | null
          video_url?: string | null
          views_count?: number
          writer_id?: string | null
          zone_city_id?: string | null
          zone_region_id?: string | null
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          author?: string
          category_id?: string | null
          competition_tag?: string | null
          content?: string | null
          content_blocks?: NonNullable<Json>
          content_kind?: string | null
          country_code?: string
          created_at?: string
          created_by?: string | null
          excerpt?: string | null
          featured?: boolean
          gallery?: string[]
          hero_display_mode?: string
          hero_order?: number
          id?: string
          image_crops?: NonNullable<Json>
          image_url?: string | null
          legacy_tag?: string | null
          live_active?: boolean
          live_end_at?: string | null
          live_event_id?: string | null
          live_start_at?: string | null
          published?: boolean
          published_at?: string
          published_by?: string | null
          read_minutes?: number | null
          review_feedback?: string | null
          section_id?: string | null
          slug?: string
          special_slug?: string | null
          status?: Database["public"]["Enums"]["post_status"]
          submitted_at?: string | null
          title?: string
          updated_at?: string
          video_embed_url?: string | null
          video_poster_url?: string | null
          video_url?: string | null
          views_count?: number
          writer_id?: string | null
          zone_city_id?: string | null
          zone_region_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "news_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "news_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "news_live_event_id_fkey"
            columns: ["live_event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "news_section_id_fkey"
            columns: ["section_id"]
            isOneToOne: false
            referencedRelation: "sections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "news_writer_id_fkey"
            columns: ["writer_id"]
            isOneToOne: false
            referencedRelation: "writers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "news_zone_city_id_fkey"
            columns: ["zone_city_id"]
            isOneToOne: false
            referencedRelation: "territory_zones"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "news_zone_region_id_fkey"
            columns: ["zone_region_id"]
            isOneToOne: false
            referencedRelation: "territory_zones"
            referencedColumns: ["id"]
          },
        ]
      }
      news_categories: {
        Row: {
          created_at: string
          description: string | null
          id: string
          name: string
          region_code: string | null
          scope: Database["public"]["Enums"]["news_scope"]
          slug: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          name: string
          region_code?: string | null
          scope?: Database["public"]["Enums"]["news_scope"]
          slug: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          region_code?: string | null
          scope?: Database["public"]["Enums"]["news_scope"]
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      news_clubs: {
        Row: {
          club_id: string
          created_at: string
          news_id: string
        }
        ComputedFields: never
        Insert: {
          club_id: string
          created_at?: string
          news_id: string
        }
        Update: {
          club_id?: string
          created_at?: string
          news_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "news_clubs_club_id_fkey"
            columns: ["club_id"]
            isOneToOne: false
            referencedRelation: "clubs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "news_clubs_club_id_fkey"
            columns: ["club_id"]
            isOneToOne: false
            referencedRelation: "clubs_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "news_clubs_news_id_fkey"
            columns: ["news_id"]
            isOneToOne: false
            referencedRelation: "news"
            referencedColumns: ["id"]
          },
        ]
      }
      news_document_files: {
        Row: {
          created_at: string
          file_name: string
          id: string
          owner_id: string
          sha256: string | null
          size_bytes: number
          state: string
          storage_path: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_name: string
          id?: string
          owner_id: string
          sha256?: string | null
          size_bytes?: number
          state?: string
          storage_path: string
        }
        Update: {
          created_at?: string
          file_name?: string
          id?: string
          owner_id?: string
          sha256?: string | null
          size_bytes?: number
          state?: string
          storage_path?: string
        }
        Relationships: []
      }
      news_documents: {
        Row: {
          created_at: string
          description: string
          file_id: string
          id: string
          news_id: string
          size_bytes: number
          sort_order: number
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          file_id: string
          id?: string
          news_id: string
          size_bytes: number
          sort_order?: number
          title: string
        }
        Update: {
          created_at?: string
          description?: string
          file_id?: string
          id?: string
          news_id?: string
          size_bytes?: number
          sort_order?: number
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "news_documents_file_id_fkey"
            columns: ["file_id"]
            isOneToOne: false
            referencedRelation: "news_document_files"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "news_documents_news_id_fkey"
            columns: ["news_id"]
            isOneToOne: false
            referencedRelation: "news"
            referencedColumns: ["id"]
          },
        ]
      }
      news_federations: {
        Row: {
          created_at: string
          federation_id: string
          news_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          federation_id: string
          news_id: string
        }
        Update: {
          created_at?: string
          federation_id?: string
          news_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "news_federations_federation_id_fkey"
            columns: ["federation_id"]
            isOneToOne: false
            referencedRelation: "federations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "news_federations_federation_id_fkey"
            columns: ["federation_id"]
            isOneToOne: false
            referencedRelation: "federations_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "news_federations_news_id_fkey"
            columns: ["news_id"]
            isOneToOne: false
            referencedRelation: "news"
            referencedColumns: ["id"]
          },
        ]
      }
      news_skaters: {
        Row: {
          created_at: string
          news_id: string
          skater_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          news_id: string
          skater_id: string
        }
        Update: {
          created_at?: string
          news_id?: string
          skater_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "news_skaters_news_id_fkey"
            columns: ["news_id"]
            isOneToOne: false
            referencedRelation: "news"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "news_skaters_skater_id_fkey"
            columns: ["skater_id"]
            isOneToOne: false
            referencedRelation: "skaters"
            referencedColumns: ["id"]
          },
        ]
      }
      news_translation_revisions: {
        Row: {
          archived_at: string
          id: string
          news_id: string
          snapshot: NonNullable<Json>
          translation_id: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string
          id?: string
          news_id: string
          snapshot: NonNullable<Json>
          translation_id: string
        }
        Update: {
          archived_at?: string
          id?: string
          news_id?: string
          snapshot?: NonNullable<Json>
          translation_id?: string
        }
        Relationships: []
      }
      news_translations: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          content: string | null
          content_blocks: NonNullable<Json>
          created_at: string
          excerpt: string | null
          id: string
          lang: string
          news_id: string
          seo_description: string | null
          seo_title: string | null
          source_hash: string | null
          source_snapshot: Json | null
          status: string
          subtitle: string | null
          title: string
          translated_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          content?: string | null
          content_blocks?: NonNullable<Json>
          created_at?: string
          excerpt?: string | null
          id?: string
          lang?: string
          news_id: string
          seo_description?: string | null
          seo_title?: string | null
          source_hash?: string | null
          source_snapshot?: Json | null
          status?: string
          subtitle?: string | null
          title?: string
          translated_at?: string | null
          updated_at?: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          content?: string | null
          content_blocks?: NonNullable<Json>
          created_at?: string
          excerpt?: string | null
          id?: string
          lang?: string
          news_id?: string
          seo_description?: string | null
          seo_title?: string | null
          source_hash?: string | null
          source_snapshot?: Json | null
          status?: string
          subtitle?: string | null
          title?: string
          translated_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "news_translations_news_id_fkey"
            columns: ["news_id"]
            isOneToOne: false
            referencedRelation: "news"
            referencedColumns: ["id"]
          },
        ]
      }
      news_views: {
        Row: {
          id: string
          news_id: string
          viewed_at: string
          visitor_hash: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          news_id: string
          viewed_at?: string
          visitor_hash: string
        }
        Update: {
          id?: string
          news_id?: string
          viewed_at?: string
          visitor_hash?: string
        }
        Relationships: [
          {
            foreignKeyName: "news_views_news_id_fkey"
            columns: ["news_id"]
            isOneToOne: false
            referencedRelation: "news"
            referencedColumns: ["id"]
          },
        ]
      }
      news_visibility: {
        Row: {
          channel: Database["public"]["Enums"]["visibility_channel"]
          country_code: string
          created_at: string
          news_id: string
        }
        ComputedFields: never
        Insert: {
          channel: Database["public"]["Enums"]["visibility_channel"]
          country_code?: string
          created_at?: string
          news_id: string
        }
        Update: {
          channel?: Database["public"]["Enums"]["visibility_channel"]
          country_code?: string
          created_at?: string
          news_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "news_visibility_news_id_fkey"
            columns: ["news_id"]
            isOneToOne: false
            referencedRelation: "news"
            referencedColumns: ["id"]
          },
        ]
      }
      newsletter_subscribers: {
        Row: {
          confirm_sent_at: string | null
          confirm_token_expires_at: string | null
          confirm_token_hash: string | null
          confirmed_at: string | null
          consent_at: string | null
          consent_text: string | null
          consent_version: string | null
          created_at: string
          email: string
          id: string
          source: string | null
          status: string
          unsubscribe_token_hash: string | null
          unsubscribed_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          confirm_sent_at?: string | null
          confirm_token_expires_at?: string | null
          confirm_token_hash?: string | null
          confirmed_at?: string | null
          consent_at?: string | null
          consent_text?: string | null
          consent_version?: string | null
          created_at?: string
          email: string
          id?: string
          source?: string | null
          status?: string
          unsubscribe_token_hash?: string | null
          unsubscribed_at?: string | null
          updated_at?: string
        }
        Update: {
          confirm_sent_at?: string | null
          confirm_token_expires_at?: string | null
          confirm_token_hash?: string | null
          confirmed_at?: string | null
          consent_at?: string | null
          consent_text?: string | null
          consent_version?: string | null
          created_at?: string
          email?: string
          id?: string
          source?: string | null
          status?: string
          unsubscribe_token_hash?: string | null
          unsubscribed_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      page_settings: {
        Row: {
          category: string | null
          created_at: string
          id: string
          label: string
          route: string | null
          slug: string
          sort_order: number
          status: Database["public"]["Enums"]["page_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          id?: string
          label: string
          route?: string | null
          slug: string
          sort_order?: number
          status?: Database["public"]["Enums"]["page_status"]
          updated_at?: string
        }
        Update: {
          category?: string | null
          created_at?: string
          id?: string
          label?: string
          route?: string | null
          slug?: string
          sort_order?: number
          status?: Database["public"]["Enums"]["page_status"]
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          age_confirmed_14_at: string | null
          avatar_url: string | null
          created_at: string
          display_name: string | null
          id: string
          section_id: string | null
          suspended_at: string | null
          terms_accepted_at: string | null
          terms_version: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          age_confirmed_14_at?: string | null
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          section_id?: string | null
          suspended_at?: string | null
          terms_accepted_at?: string | null
          terms_version?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          age_confirmed_14_at?: string | null
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          section_id?: string | null
          suspended_at?: string | null
          terms_accepted_at?: string | null
          terms_version?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_section_id_fkey"
            columns: ["section_id"]
            isOneToOne: false
            referencedRelation: "sections"
            referencedColumns: ["id"]
          },
        ]
      }
      races: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          display_order: number
          event_id: string
          gender: string | null
          id: string
          race_name: string
          scheduled_time: string
          status: Database["public"]["Enums"]["live_center_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          display_order?: number
          event_id: string
          gender?: string | null
          id?: string
          race_name: string
          scheduled_time?: string
          status?: Database["public"]["Enums"]["live_center_status"]
          updated_at?: string
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          display_order?: number
          event_id?: string
          gender?: string | null
          id?: string
          race_name?: string
          scheduled_time?: string
          status?: Database["public"]["Enums"]["live_center_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "races_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      rate_limit_hits: {
        Row: {
          action: string
          created_at: string
          id: number
          identity: string
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          id?: number
          identity: string
        }
        Update: {
          action?: string
          created_at?: string
          id?: number
          identity?: string
        }
        Relationships: []
      }
      regions: {
        Row: {
          code: string
          country_code: string
          created_at: string
          flag_url: string | null
          id: string
          name: string
          scope: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          code: string
          country_code?: string
          created_at?: string
          flag_url?: string | null
          id?: string
          name: string
          scope?: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          code?: string
          country_code?: string
          created_at?: string
          flag_url?: string | null
          id?: string
          name?: string
          scope?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      result_csv_mappings: {
        Row: {
          created_at: string
          created_by: string | null
          defaults: NonNullable<Json>
          id: string
          mapping: NonNullable<Json>
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          defaults?: NonNullable<Json>
          id?: string
          mapping?: NonNullable<Json>
          name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          defaults?: NonNullable<Json>
          id?: string
          mapping?: NonNullable<Json>
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      result_documents: {
        Row: {
          created_at: string
          doc_type: Database["public"]["Enums"]["result_doc_type"]
          event_id: string
          file_path: string | null
          file_size: number | null
          file_url: string
          id: string
          jornada: string | null
          name: string
          sort_order: number
          status: Database["public"]["Enums"]["result_doc_status"]
          updated_at: string
          visible: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          doc_type?: Database["public"]["Enums"]["result_doc_type"]
          event_id: string
          file_path?: string | null
          file_size?: number | null
          file_url: string
          id?: string
          jornada?: string | null
          name: string
          sort_order?: number
          status?: Database["public"]["Enums"]["result_doc_status"]
          updated_at?: string
          visible?: boolean
        }
        Update: {
          created_at?: string
          doc_type?: Database["public"]["Enums"]["result_doc_type"]
          event_id?: string
          file_path?: string | null
          file_size?: number | null
          file_url?: string
          id?: string
          jornada?: string | null
          name?: string
          sort_order?: number
          status?: Database["public"]["Enums"]["result_doc_status"]
          updated_at?: string
          visible?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "result_documents_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "result_events"
            referencedColumns: ["id"]
          },
        ]
      }
      result_events: {
        Row: {
          banner_url: string | null
          city: string | null
          competition_type: string | null
          country: string | null
          created_at: string
          end_date: string | null
          event_date: string | null
          featured: boolean
          featured_in_live_center: boolean
          home_order: number
          id: string
          main_category: string | null
          name: string
          organizer: string | null
          pdf_url: string | null
          placements: string[]
          poster_url: string | null
          provider_attribution: string | null
          provider_attribution_visible: boolean
          provider_event_ref: string | null
          published: boolean
          region: string | null
          results_provider: string
          season: string | null
          show_in_home: boolean
          slug: string
          sort_order: number
          source_url: string | null
          status: Database["public"]["Enums"]["live_result_status"]
          stream_active: boolean
          stream_archived_at: string | null
          stream_attribution: string | null
          stream_cta_label: string | null
          stream_cta_url: string | null
          stream_description: string | null
          stream_embed_url: string | null
          stream_ends_at: string | null
          stream_poster_alt: string | null
          stream_poster_mobile_url: string | null
          stream_poster_url: string | null
          stream_provider: string | null
          stream_published: boolean
          stream_scheduled_at: string | null
          stream_status: string
          stream_title: string | null
          stream_url: string | null
          updated_at: string
          venue: string | null
        }
        ComputedFields: never
        Insert: {
          banner_url?: string | null
          city?: string | null
          competition_type?: string | null
          country?: string | null
          created_at?: string
          end_date?: string | null
          event_date?: string | null
          featured?: boolean
          featured_in_live_center?: boolean
          home_order?: number
          id?: string
          main_category?: string | null
          name: string
          organizer?: string | null
          pdf_url?: string | null
          placements?: string[]
          poster_url?: string | null
          provider_attribution?: string | null
          provider_attribution_visible?: boolean
          provider_event_ref?: string | null
          published?: boolean
          region?: string | null
          results_provider?: string
          season?: string | null
          show_in_home?: boolean
          slug: string
          sort_order?: number
          source_url?: string | null
          status?: Database["public"]["Enums"]["live_result_status"]
          stream_active?: boolean
          stream_archived_at?: string | null
          stream_attribution?: string | null
          stream_cta_label?: string | null
          stream_cta_url?: string | null
          stream_description?: string | null
          stream_embed_url?: string | null
          stream_ends_at?: string | null
          stream_poster_alt?: string | null
          stream_poster_mobile_url?: string | null
          stream_poster_url?: string | null
          stream_provider?: string | null
          stream_published?: boolean
          stream_scheduled_at?: string | null
          stream_status?: string
          stream_title?: string | null
          stream_url?: string | null
          updated_at?: string
          venue?: string | null
        }
        Update: {
          banner_url?: string | null
          city?: string | null
          competition_type?: string | null
          country?: string | null
          created_at?: string
          end_date?: string | null
          event_date?: string | null
          featured?: boolean
          featured_in_live_center?: boolean
          home_order?: number
          id?: string
          main_category?: string | null
          name?: string
          organizer?: string | null
          pdf_url?: string | null
          placements?: string[]
          poster_url?: string | null
          provider_attribution?: string | null
          provider_attribution_visible?: boolean
          provider_event_ref?: string | null
          published?: boolean
          region?: string | null
          results_provider?: string
          season?: string | null
          show_in_home?: boolean
          slug?: string
          sort_order?: number
          source_url?: string | null
          status?: Database["public"]["Enums"]["live_result_status"]
          stream_active?: boolean
          stream_archived_at?: string | null
          stream_attribution?: string | null
          stream_cta_label?: string | null
          stream_cta_url?: string | null
          stream_description?: string | null
          stream_embed_url?: string | null
          stream_ends_at?: string | null
          stream_poster_alt?: string | null
          stream_poster_mobile_url?: string | null
          stream_poster_url?: string | null
          stream_provider?: string | null
          stream_published?: boolean
          stream_scheduled_at?: string | null
          stream_status?: string
          stream_title?: string | null
          stream_url?: string | null
          updated_at?: string
          venue?: string | null
        }
        Relationships: []
      }
      result_skaters: {
        Row: {
          created_at: string
          result_id: string
          skater_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          result_id: string
          skater_id: string
        }
        Update: {
          created_at?: string
          result_id?: string
          skater_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "result_skaters_result_id_fkey"
            columns: ["result_id"]
            isOneToOne: false
            referencedRelation: "results"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "result_skaters_skater_id_fkey"
            columns: ["skater_id"]
            isOneToOne: false
            referencedRelation: "skaters"
            referencedColumns: ["id"]
          },
        ]
      }
      results: {
        Row: {
          athlete_name: string
          club: string | null
          country: string | null
          created_at: string
          gap: string | null
          id: string
          is_highlighted: boolean
          position: number
          race_id: string
          time: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          athlete_name: string
          club?: string | null
          country?: string | null
          created_at?: string
          gap?: string | null
          id?: string
          is_highlighted?: boolean
          position: number
          race_id: string
          time?: string | null
          updated_at?: string
        }
        Update: {
          athlete_name?: string
          club?: string | null
          country?: string | null
          created_at?: string
          gap?: string | null
          id?: string
          is_highlighted?: boolean
          position?: number
          race_id?: string
          time?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "results_race_id_fkey"
            columns: ["race_id"]
            isOneToOne: false
            referencedRelation: "races"
            referencedColumns: ["id"]
          },
        ]
      }
      results_sync_cron_token: {
        Row: {
          created_at: string
          id: number
          token: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: number
          token?: string
        }
        Update: {
          created_at?: string
          id?: number
          token?: string
        }
        Relationships: []
      }
      results_sync_state: {
        Row: {
          active_from: string
          active_to: string
          consecutive_failures: number
          default_priority: string
          emergency_stop: boolean
          enabled: boolean
          halt_reason: string | null
          halted: boolean
          halted_at: string | null
          key: string
          label: string
          last_attempt_at: string | null
          last_error: string | null
          last_rows: number | null
          last_success_at: string | null
          lock_until: string | null
          modalidad_slug: string
          off_window_mode: string
          reactivated_at: string | null
          reactivated_by: string | null
          source_base_url: string
          target_result_event_id: string
          updated_at: string
          vensport_home_fetched_at: string | null
          vensport_last_fetch_at: string | null
        }
        ComputedFields: never
        Insert: {
          active_from?: string
          active_to?: string
          consecutive_failures?: number
          default_priority?: string
          emergency_stop?: boolean
          enabled?: boolean
          halt_reason?: string | null
          halted?: boolean
          halted_at?: string | null
          key: string
          label?: string
          last_attempt_at?: string | null
          last_error?: string | null
          last_rows?: number | null
          last_success_at?: string | null
          lock_until?: string | null
          modalidad_slug: string
          off_window_mode?: string
          reactivated_at?: string | null
          reactivated_by?: string | null
          source_base_url: string
          target_result_event_id: string
          updated_at?: string
          vensport_home_fetched_at?: string | null
          vensport_last_fetch_at?: string | null
        }
        Update: {
          active_from?: string
          active_to?: string
          consecutive_failures?: number
          default_priority?: string
          emergency_stop?: boolean
          enabled?: boolean
          halt_reason?: string | null
          halted?: boolean
          halted_at?: string | null
          key?: string
          label?: string
          last_attempt_at?: string | null
          last_error?: string | null
          last_rows?: number | null
          last_success_at?: string | null
          lock_until?: string | null
          modalidad_slug?: string
          off_window_mode?: string
          reactivated_at?: string | null
          reactivated_by?: string | null
          source_base_url?: string
          target_result_event_id?: string
          updated_at?: string
          vensport_home_fetched_at?: string | null
          vensport_last_fetch_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "results_sync_state_target_result_event_id_fkey"
            columns: ["target_result_event_id"]
            isOneToOne: false
            referencedRelation: "result_events"
            referencedColumns: ["id"]
          },
        ]
      }
      schedule_items: {
        Row: {
          auto_finalized_at: string | null
          category: string | null
          country_code: string
          created_at: string
          discipline: string | null
          event_name: string
          event_name_en: string | null
          featured: boolean
          gender: string | null
          id: string
          location: string | null
          original_scheduled_at: string | null
          pending_scheduled_at: string | null
          phase: string | null
          published: boolean
          reschedule_note: string | null
          rescheduled_at: string | null
          result_event_id: string | null
          scheduled_at: string
          sort_order: number
          status: Database["public"]["Enums"]["schedule_status"]
          updated_at: string
          venue_type: string | null
        }
        ComputedFields: never
        Insert: {
          auto_finalized_at?: string | null
          category?: string | null
          country_code?: string
          created_at?: string
          discipline?: string | null
          event_name: string
          event_name_en?: string | null
          featured?: boolean
          gender?: string | null
          id?: string
          location?: string | null
          original_scheduled_at?: string | null
          pending_scheduled_at?: string | null
          phase?: string | null
          published?: boolean
          reschedule_note?: string | null
          rescheduled_at?: string | null
          result_event_id?: string | null
          scheduled_at: string
          sort_order?: number
          status?: Database["public"]["Enums"]["schedule_status"]
          updated_at?: string
          venue_type?: string | null
        }
        Update: {
          auto_finalized_at?: string | null
          category?: string | null
          country_code?: string
          created_at?: string
          discipline?: string | null
          event_name?: string
          event_name_en?: string | null
          featured?: boolean
          gender?: string | null
          id?: string
          location?: string | null
          original_scheduled_at?: string | null
          pending_scheduled_at?: string | null
          phase?: string | null
          published?: boolean
          reschedule_note?: string | null
          rescheduled_at?: string | null
          result_event_id?: string | null
          scheduled_at?: string
          sort_order?: number
          status?: Database["public"]["Enums"]["schedule_status"]
          updated_at?: string
          venue_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "schedule_items_result_event_id_fkey"
            columns: ["result_event_id"]
            isOneToOne: false
            referencedRelation: "result_events"
            referencedColumns: ["id"]
          },
        ]
      }
      sections: {
        Row: {
          active: boolean
          created_at: string
          description: string | null
          id: string
          name: string
          slug: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          description?: string | null
          id?: string
          name: string
          slug: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      security_audit_log: {
        Row: {
          action: string
          actor_id: string | null
          actor_role: string | null
          created_at: string
          details: NonNullable<Json>
          id: string
          ip_hash: string | null
          resource: string | null
          resource_id: string | null
          result: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          actor_role?: string | null
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          ip_hash?: string | null
          resource?: string | null
          resource_id?: string | null
          result?: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          actor_role?: string | null
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          ip_hash?: string | null
          resource?: string | null
          resource_id?: string | null
          result?: string
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          key: string
          updated_at: string
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          value?: NonNullable<Json>
        }
        Update: {
          key?: string
          updated_at?: string
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      skaters: {
        Row: {
          active: boolean
          bio: string | null
          birth_year: number | null
          category: string | null
          club_id: string | null
          country_code: string
          cover_url: string | null
          created_at: string
          dominant_foot: string | null
          featured: boolean
          full_name: string
          gallery: NonNullable<Json>
          gender: string | null
          height_cm: number | null
          id: string
          is_legend: boolean
          palmares: NonNullable<Json>
          personal_records: NonNullable<Json>
          photo_url: string | null
          province: string | null
          published: boolean
          region_id: string | null
          slug: string
          social: NonNullable<Json>
          specialty: string | null
          sponsors: NonNullable<Json>
          total_points: number
          updated_at: string
          weight_kg: number | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          bio?: string | null
          birth_year?: number | null
          category?: string | null
          club_id?: string | null
          country_code?: string
          cover_url?: string | null
          created_at?: string
          dominant_foot?: string | null
          featured?: boolean
          full_name: string
          gallery?: NonNullable<Json>
          gender?: string | null
          height_cm?: number | null
          id?: string
          is_legend?: boolean
          palmares?: NonNullable<Json>
          personal_records?: NonNullable<Json>
          photo_url?: string | null
          province?: string | null
          published?: boolean
          region_id?: string | null
          slug: string
          social?: NonNullable<Json>
          specialty?: string | null
          sponsors?: NonNullable<Json>
          total_points?: number
          updated_at?: string
          weight_kg?: number | null
        }
        Update: {
          active?: boolean
          bio?: string | null
          birth_year?: number | null
          category?: string | null
          club_id?: string | null
          country_code?: string
          cover_url?: string | null
          created_at?: string
          dominant_foot?: string | null
          featured?: boolean
          full_name?: string
          gallery?: NonNullable<Json>
          gender?: string | null
          height_cm?: number | null
          id?: string
          is_legend?: boolean
          palmares?: NonNullable<Json>
          personal_records?: NonNullable<Json>
          photo_url?: string | null
          province?: string | null
          published?: boolean
          region_id?: string | null
          slug?: string
          social?: NonNullable<Json>
          specialty?: string | null
          sponsors?: NonNullable<Json>
          total_points?: number
          updated_at?: string
          weight_kg?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "skaters_club_id_fkey"
            columns: ["club_id"]
            isOneToOne: false
            referencedRelation: "clubs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skaters_club_id_fkey"
            columns: ["club_id"]
            isOneToOne: false
            referencedRelation: "clubs_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skaters_region_id_fkey"
            columns: ["region_id"]
            isOneToOne: false
            referencedRelation: "regions"
            referencedColumns: ["id"]
          },
        ]
      }
      special_editorials: {
        Row: {
          cover_url: string
          created_at: string
          ctas: NonNullable<Json>
          description: string
          end_date: string | null
          event_id: string | null
          event_mode_active: boolean
          featured_home: boolean
          hero_image_alt: string
          hero_image_mobile_alt: string
          hero_image_mobile_url: string
          hero_image_url: string
          id: string
          location: string
          result_event_id: string | null
          schedule_notice: string | null
          schedule_notice_visible: boolean
          slug: string
          sort_order: number
          start_date: string | null
          status: string
          subtitle: string
          title: string
          today_override: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cover_url?: string
          created_at?: string
          ctas?: NonNullable<Json>
          description?: string
          end_date?: string | null
          event_id?: string | null
          event_mode_active?: boolean
          featured_home?: boolean
          hero_image_alt?: string
          hero_image_mobile_alt?: string
          hero_image_mobile_url?: string
          hero_image_url?: string
          id?: string
          location?: string
          result_event_id?: string | null
          schedule_notice?: string | null
          schedule_notice_visible?: boolean
          slug: string
          sort_order?: number
          start_date?: string | null
          status?: string
          subtitle?: string
          title: string
          today_override?: string | null
          updated_at?: string
        }
        Update: {
          cover_url?: string
          created_at?: string
          ctas?: NonNullable<Json>
          description?: string
          end_date?: string | null
          event_id?: string | null
          event_mode_active?: boolean
          featured_home?: boolean
          hero_image_alt?: string
          hero_image_mobile_alt?: string
          hero_image_mobile_url?: string
          hero_image_url?: string
          id?: string
          location?: string
          result_event_id?: string | null
          schedule_notice?: string | null
          schedule_notice_visible?: boolean
          slug?: string
          sort_order?: number
          start_date?: string | null
          status?: string
          subtitle?: string
          title?: string
          today_override?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "special_editorials_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "special_editorials_result_event_id_fkey"
            columns: ["result_event_id"]
            isOneToOne: false
            referencedRelation: "result_events"
            referencedColumns: ["id"]
          },
        ]
      }
      special_piece_member_results: {
        Row: {
          competition: string
          created_at: string
          event_name: string | null
          id: string
          medal: string | null
          member_id: string
          result: string | null
          result_date: string | null
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          competition?: string
          created_at?: string
          event_name?: string | null
          id?: string
          medal?: string | null
          member_id: string
          result?: string | null
          result_date?: string | null
          sort_order?: number
          updated_at?: string
        }
        Update: {
          competition?: string
          created_at?: string
          event_name?: string | null
          id?: string
          medal?: string | null
          member_id?: string
          result?: string | null
          result_date?: string | null
          sort_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "special_piece_member_results_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "special_piece_members"
            referencedColumns: ["id"]
          },
        ]
      }
      special_piece_members: {
        Row: {
          alt_image_url: string | null
          bio: string | null
          button_label: string | null
          category: string | null
          club: string | null
          country_code: string | null
          created_at: string
          display_name: string | null
          first_name: string
          id: string
          image_url: string | null
          last_name: string
          link_url: string | null
          next_schedule_item_id: string | null
          piece_id: string
          published: boolean
          skater_id: string | null
          sort_order: number
          specialty: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          alt_image_url?: string | null
          bio?: string | null
          button_label?: string | null
          category?: string | null
          club?: string | null
          country_code?: string | null
          created_at?: string
          display_name?: string | null
          first_name?: string
          id?: string
          image_url?: string | null
          last_name?: string
          link_url?: string | null
          next_schedule_item_id?: string | null
          piece_id: string
          published?: boolean
          skater_id?: string | null
          sort_order?: number
          specialty?: string | null
          updated_at?: string
        }
        Update: {
          alt_image_url?: string | null
          bio?: string | null
          button_label?: string | null
          category?: string | null
          club?: string | null
          country_code?: string | null
          created_at?: string
          display_name?: string | null
          first_name?: string
          id?: string
          image_url?: string | null
          last_name?: string
          link_url?: string | null
          next_schedule_item_id?: string | null
          piece_id?: string
          published?: boolean
          skater_id?: string | null
          sort_order?: number
          specialty?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "special_piece_members_next_schedule_item_id_fkey"
            columns: ["next_schedule_item_id"]
            isOneToOne: false
            referencedRelation: "schedule_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "special_piece_members_piece_id_fkey"
            columns: ["piece_id"]
            isOneToOne: false
            referencedRelation: "special_pieces"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "special_piece_members_skater_id_fkey"
            columns: ["skater_id"]
            isOneToOne: false
            referencedRelation: "skaters"
            referencedColumns: ["id"]
          },
        ]
      }
      special_pieces: {
        Row: {
          button_label: string | null
          category: string
          content_blocks: NonNullable<Json>
          content_md: string
          created_at: string
          crops: NonNullable<Json>
          description: string
          excerpt: string
          external_url: string
          feature_data: Json | null
          featured: boolean
          gallery: NonNullable<Json>
          id: string
          image_url: string
          kicker: string
          number: string
          related_news_ids: string[]
          related_result_event_ids: string[]
          related_video_ids: string[]
          secondary_image_url: string | null
          slug: string
          sort_order: number
          special_slug: string
          status: string
          subtitle: string | null
          thumbnail_url: string
          title: string
          updated_at: string
          visible: boolean
        }
        ComputedFields: never
        Insert: {
          button_label?: string | null
          category?: string
          content_blocks?: NonNullable<Json>
          content_md?: string
          created_at?: string
          crops?: NonNullable<Json>
          description?: string
          excerpt?: string
          external_url?: string
          feature_data?: Json | null
          featured?: boolean
          gallery?: NonNullable<Json>
          id?: string
          image_url?: string
          kicker?: string
          number?: string
          related_news_ids?: string[]
          related_result_event_ids?: string[]
          related_video_ids?: string[]
          secondary_image_url?: string | null
          slug: string
          sort_order?: number
          special_slug: string
          status?: string
          subtitle?: string | null
          thumbnail_url?: string
          title: string
          updated_at?: string
          visible?: boolean
        }
        Update: {
          button_label?: string | null
          category?: string
          content_blocks?: NonNullable<Json>
          content_md?: string
          created_at?: string
          crops?: NonNullable<Json>
          description?: string
          excerpt?: string
          external_url?: string
          feature_data?: Json | null
          featured?: boolean
          gallery?: NonNullable<Json>
          id?: string
          image_url?: string
          kicker?: string
          number?: string
          related_news_ids?: string[]
          related_result_event_ids?: string[]
          related_video_ids?: string[]
          secondary_image_url?: string | null
          slug?: string
          sort_order?: number
          special_slug?: string
          status?: string
          subtitle?: string | null
          thumbnail_url?: string
          title?: string
          updated_at?: string
          visible?: boolean
        }
        Relationships: []
      }
      sponsors: {
        Row: {
          country_code: string
          created_at: string
          description: string | null
          id: string
          logo_url: string | null
          name: string
          published: boolean
          show_on_tv: boolean
          slug: string
          sort_order: number
          tier: string
          tv_sort_order: number
          tv_tier: string
          updated_at: string
          website_url: string | null
        }
        ComputedFields: never
        Insert: {
          country_code?: string
          created_at?: string
          description?: string | null
          id?: string
          logo_url?: string | null
          name: string
          published?: boolean
          show_on_tv?: boolean
          slug: string
          sort_order?: number
          tier?: string
          tv_sort_order?: number
          tv_tier?: string
          updated_at?: string
          website_url?: string | null
        }
        Update: {
          country_code?: string
          created_at?: string
          description?: string | null
          id?: string
          logo_url?: string | null
          name?: string
          published?: boolean
          show_on_tv?: boolean
          slug?: string
          sort_order?: number
          tier?: string
          tv_sort_order?: number
          tv_tier?: string
          updated_at?: string
          website_url?: string | null
        }
        Relationships: []
      }
      team_members: {
        Row: {
          bio: string | null
          created_at: string
          full_name: string
          id: string
          photo_url: string | null
          published: boolean
          role: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bio?: string | null
          created_at?: string
          full_name: string
          id?: string
          photo_url?: string | null
          published?: boolean
          role: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          bio?: string | null
          created_at?: string
          full_name?: string
          id?: string
          photo_url?: string | null
          published?: boolean
          role?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      territory_zones: {
        Row: {
          active: boolean
          created_at: string
          id: string
          name: string
          parent_id: string | null
          slug: string
          sort_order: number
          territory_code: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          name: string
          parent_id?: string | null
          slug: string
          sort_order?: number
          territory_code: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          name?: string
          parent_id?: string | null
          slug?: string
          sort_order?: number
          territory_code?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "territory_zones_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "territory_zones"
            referencedColumns: ["id"]
          },
        ]
      }
      ticker_items: {
        Row: {
          active: boolean
          created_at: string
          id: string
          link_url: string | null
          sort_order: number
          text: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          link_url?: string | null
          sort_order?: number
          text: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          link_url?: string | null
          sort_order?: number
          text?: string
          updated_at?: string
        }
        Relationships: []
      }
      tv_broadcasts: {
        Row: {
          country_code: string
          cover_url: string | null
          created_at: string
          description: string | null
          id: string
          location: string | null
          platform: string
          published: boolean
          scheduled_at: string
          sort_order: number
          stream_url: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          country_code?: string
          cover_url?: string | null
          created_at?: string
          description?: string | null
          id?: string
          location?: string | null
          platform?: string
          published?: boolean
          scheduled_at: string
          sort_order?: number
          stream_url?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          country_code?: string
          cover_url?: string | null
          created_at?: string
          description?: string | null
          id?: string
          location?: string | null
          platform?: string
          published?: boolean
          scheduled_at?: string
          sort_order?: number
          stream_url?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      tv_highlights: {
        Row: {
          category: string | null
          country_code: string
          created_at: string
          description: string | null
          duration: string | null
          featured: boolean
          id: string
          published: boolean
          sort_order: number
          thumbnail_url: string | null
          title: string
          updated_at: string
          video_url: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          country_code?: string
          created_at?: string
          description?: string | null
          duration?: string | null
          featured?: boolean
          id?: string
          published?: boolean
          sort_order?: number
          thumbnail_url?: string | null
          title: string
          updated_at?: string
          video_url: string
        }
        Update: {
          category?: string | null
          country_code?: string
          created_at?: string
          description?: string | null
          duration?: string | null
          featured?: boolean
          id?: string
          published?: boolean
          sort_order?: number
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
          video_url?: string
        }
        Relationships: []
      }
      tv_settings: {
        Row: {
          featured_result_event_id: string | null
          id: string
          live_center_event_slug: string | null
          live_center_position: string
          live_ends_at: string | null
          live_is_active: boolean
          live_starts_at: string | null
          live_stream_url: string | null
          live_subtitle: string | null
          live_thumbnail_url: string | null
          live_title: string
          next_event_at: string | null
          next_event_title: string | null
          premium_autoplay: boolean
          premium_interval_ms: number
          premium_show_arrows: boolean
          premium_show_dots: boolean
          show_full_results_button: boolean
          show_live_center: boolean
          status_label: string
          subscribe_button_text: string | null
          subscribe_button_url: string | null
          subscribe_text: string | null
          subscribe_title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          featured_result_event_id?: string | null
          id?: string
          live_center_event_slug?: string | null
          live_center_position?: string
          live_ends_at?: string | null
          live_is_active?: boolean
          live_starts_at?: string | null
          live_stream_url?: string | null
          live_subtitle?: string | null
          live_thumbnail_url?: string | null
          live_title?: string
          next_event_at?: string | null
          next_event_title?: string | null
          premium_autoplay?: boolean
          premium_interval_ms?: number
          premium_show_arrows?: boolean
          premium_show_dots?: boolean
          show_full_results_button?: boolean
          show_live_center?: boolean
          status_label?: string
          subscribe_button_text?: string | null
          subscribe_button_url?: string | null
          subscribe_text?: string | null
          subscribe_title?: string | null
          updated_at?: string
        }
        Update: {
          featured_result_event_id?: string | null
          id?: string
          live_center_event_slug?: string | null
          live_center_position?: string
          live_ends_at?: string | null
          live_is_active?: boolean
          live_starts_at?: string | null
          live_stream_url?: string | null
          live_subtitle?: string | null
          live_thumbnail_url?: string | null
          live_title?: string
          next_event_at?: string | null
          next_event_title?: string | null
          premium_autoplay?: boolean
          premium_interval_ms?: number
          premium_show_arrows?: boolean
          premium_show_dots?: boolean
          show_full_results_button?: boolean
          show_live_center?: boolean
          status_label?: string
          subscribe_button_text?: string | null
          subscribe_button_url?: string | null
          subscribe_text?: string | null
          subscribe_title?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tv_settings_featured_result_event_id_fkey"
            columns: ["featured_result_event_id"]
            isOneToOne: false
            referencedRelation: "result_events"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      vensport_pages: {
        Row: {
          competition_date: string | null
          complete: boolean
          created_at: string
          division_id: string
          is_section: boolean
          last_diff: Json | null
          last_fetched_at: string | null
          last_status: string | null
          row_count: number
          section: string
          source_competition_id: string | null
          sync_key: string
          title: string
        }
        ComputedFields: never
        Insert: {
          competition_date?: string | null
          complete?: boolean
          created_at?: string
          division_id: string
          is_section?: boolean
          last_diff?: Json | null
          last_fetched_at?: string | null
          last_status?: string | null
          row_count?: number
          section?: string
          source_competition_id?: string | null
          sync_key: string
          title: string
        }
        Update: {
          competition_date?: string | null
          complete?: boolean
          created_at?: string
          division_id?: string
          is_section?: boolean
          last_diff?: Json | null
          last_fetched_at?: string | null
          last_status?: string | null
          row_count?: number
          section?: string
          source_competition_id?: string | null
          sync_key?: string
          title?: string
        }
        Relationships: []
      }
      video_skaters: {
        Row: {
          created_at: string
          skater_id: string
          video_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          skater_id: string
          video_id: string
        }
        Update: {
          created_at?: string
          skater_id?: string
          video_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "video_skaters_skater_id_fkey"
            columns: ["skater_id"]
            isOneToOne: false
            referencedRelation: "skaters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_skaters_video_id_fkey"
            columns: ["video_id"]
            isOneToOne: false
            referencedRelation: "videos"
            referencedColumns: ["id"]
          },
        ]
      }
      videos: {
        Row: {
          category: string | null
          club_id: string | null
          country_code: string
          created_at: string
          description: string | null
          duration_seconds: number | null
          event_id: string | null
          featured: boolean
          id: string
          news_id: string | null
          published: boolean
          published_at: string
          slug: string
          sort_order: number
          thumbnail_url: string | null
          title: string
          updated_at: string
          video_url: string | null
          youtube_id: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          club_id?: string | null
          country_code?: string
          created_at?: string
          description?: string | null
          duration_seconds?: number | null
          event_id?: string | null
          featured?: boolean
          id?: string
          news_id?: string | null
          published?: boolean
          published_at?: string
          slug: string
          sort_order?: number
          thumbnail_url?: string | null
          title: string
          updated_at?: string
          video_url?: string | null
          youtube_id?: string | null
        }
        Update: {
          category?: string | null
          club_id?: string | null
          country_code?: string
          created_at?: string
          description?: string | null
          duration_seconds?: number | null
          event_id?: string | null
          featured?: boolean
          id?: string
          news_id?: string | null
          published?: boolean
          published_at?: string
          slug?: string
          sort_order?: number
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
          video_url?: string | null
          youtube_id?: string | null
        }
        Relationships: []
      }
      writers: {
        Row: {
          bio: string | null
          created_at: string
          full_name: string
          id: string
          photo_url: string | null
          published: boolean
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bio?: string | null
          created_at?: string
          full_name: string
          id?: string
          photo_url?: string | null
          published?: boolean
          sort_order?: number
          updated_at?: string
        }
        Update: {
          bio?: string | null
          created_at?: string
          full_name?: string
          id?: string
          photo_url?: string | null
          published?: boolean
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      clubs_public: {
        Row: {
          address: string | null
          categories: string[] | null
          city: string | null
          coaches: Json | null
          country_code: string | null
          cover_url: string | null
          created_at: string | null
          description: string | null
          facebook_url: string | null
          featured: boolean | null
          founded_year: number | null
          gallery: string[] | null
          history: string | null
          id: string | null
          instagram_url: string | null
          logo_url: string | null
          name: string | null
          province: string | null
          published: boolean | null
          region_id: string | null
          school_type: string | null
          slug: string | null
          tiktok_url: string | null
          updated_at: string | null
          website: string | null
          youtube_url: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          categories?: string[] | null
          city?: string | null
          coaches?: Json | null
          country_code?: string | null
          cover_url?: string | null
          created_at?: string | null
          description?: string | null
          facebook_url?: string | null
          featured?: boolean | null
          founded_year?: number | null
          gallery?: string[] | null
          history?: string | null
          id?: string | null
          instagram_url?: string | null
          logo_url?: string | null
          name?: string | null
          province?: string | null
          published?: boolean | null
          region_id?: string | null
          school_type?: string | null
          slug?: string | null
          tiktok_url?: string | null
          updated_at?: string | null
          website?: string | null
          youtube_url?: string | null
        }
        Update: {
          address?: string | null
          categories?: string[] | null
          city?: string | null
          coaches?: Json | null
          country_code?: string | null
          cover_url?: string | null
          created_at?: string | null
          description?: string | null
          facebook_url?: string | null
          featured?: boolean | null
          founded_year?: number | null
          gallery?: string[] | null
          history?: string | null
          id?: string | null
          instagram_url?: string | null
          logo_url?: string | null
          name?: string | null
          province?: string | null
          published?: boolean | null
          region_id?: string | null
          school_type?: string | null
          slug?: string | null
          tiktok_url?: string | null
          updated_at?: string | null
          website?: string | null
          youtube_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "clubs_region_id_fkey"
            columns: ["region_id"]
            isOneToOne: false
            referencedRelation: "regions"
            referencedColumns: ["id"]
          },
        ]
      }
      community_submissions_public: {
        Row: {
          country_code: string | null
          created_at: string | null
          description: string | null
          id: string | null
          image_urls: string[] | null
          links: string[] | null
          name: string | null
          news_id: string | null
          status: string | null
          submission_type: string | null
          title: string | null
        }
        ComputedFields: never
        Insert: {
          country_code?: string | null
          created_at?: string | null
          description?: string | null
          id?: string | null
          image_urls?: string[] | null
          links?: string[] | null
          name?: string | null
          news_id?: string | null
          status?: string | null
          submission_type?: string | null
          title?: string | null
        }
        Update: {
          country_code?: string | null
          created_at?: string | null
          description?: string | null
          id?: string | null
          image_urls?: string[] | null
          links?: string[] | null
          name?: string | null
          news_id?: string | null
          status?: string | null
          submission_type?: string | null
          title?: string | null
        }
        Relationships: []
      }
      federations_public: {
        Row: {
          address: string | null
          city: string | null
          country_code: string | null
          cover_url: string | null
          created_at: string | null
          description: string | null
          featured: boolean | null
          founded_year: number | null
          id: string | null
          logo_url: string | null
          name: string | null
          parent_id: string | null
          president: string | null
          published: boolean | null
          region_code: string | null
          region_name: string | null
          short_name: string | null
          slug: string | null
          social: Json | null
          type: string | null
          updated_at: string | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          city?: string | null
          country_code?: string | null
          cover_url?: string | null
          created_at?: string | null
          description?: string | null
          featured?: boolean | null
          founded_year?: number | null
          id?: string | null
          logo_url?: string | null
          name?: string | null
          parent_id?: string | null
          president?: string | null
          published?: boolean | null
          region_code?: string | null
          region_name?: string | null
          short_name?: string | null
          slug?: string | null
          social?: Json | null
          type?: string | null
          updated_at?: string | null
          website?: string | null
        }
        Update: {
          address?: string | null
          city?: string | null
          country_code?: string | null
          cover_url?: string | null
          created_at?: string | null
          description?: string | null
          featured?: boolean | null
          founded_year?: number | null
          id?: string | null
          logo_url?: string | null
          name?: string | null
          parent_id?: string | null
          president?: string | null
          published?: boolean | null
          region_code?: string | null
          region_name?: string | null
          short_name?: string | null
          slug?: string | null
          social?: Json | null
          type?: string | null
          updated_at?: string | null
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "federations_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "federations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "federations_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "federations_public"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      account_is_active: { Args: { _user_id: string }; Returns: boolean }
      admin_list_account_details: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          email: string
          email_confirmed: boolean
          last_sign_in_at: string
          user_id: string
        }[]
      }
      admin_list_account_emails: {
        Args: Record<PropertyKey, never>
        Returns: {
          email: string
          user_id: string
        }[]
      }
      admin_list_community_submissions: {
        Args: Record<PropertyKey, never>
        Returns: {
          admin_notes: string | null
          country_code: string
          created_at: string
          declarations: NonNullable<Json>
          declarations_accepted_at: string | null
          declarations_version: string | null
          description: string
          email: string
          has_minors: boolean | null
          id: string
          image_paths: string[]
          image_urls: string[]
          links: string[]
          name: string
          news_id: string | null
          phone: string | null
          photo_credit: string | null
          retention_until: string | null
          status: string
          submission_type: string
          title: string
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "community_submissions"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      admin_mfa_ok: { Args: Record<PropertyKey, never>; Returns: boolean }
      can_access_own_editorial: {
        Args: {
          _action: string
          _country: string
          _kind: string
          _owner: string
          _section_id: string
        }
        Returns: boolean
      }
      can_edit_country: {
        Args: { _country: string; _user_id: string }
        Returns: boolean
      }
      can_edit_news_documents: { Args: { _news: string }; Returns: boolean }
      can_manage_section: {
        Args: { _action: string; _section: string }
        Returns: boolean
      }
      check_rate_limit: {
        Args: {
          _action: string
          _identity: string
          _max_hits: number
          _window_seconds: number
        }
        Returns: boolean
      }
      convert_live_to_result_event: {
        Args: { _event_id: string }
        Returns: string
      }
      current_user_section_id: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      edit_news_document_metadata: {
        Args: {
          _description: string
          _document: string
          _news: string
          _order: number
          _title: string
        }
        Returns: undefined
      }
      editor_country_code: { Args: { _user_id: string }; Returns: string }
      finish_news_document: {
        Args: {
          _actor: string
          _file: string
          _hash: string
          _news: string
          _replace?: string
          _size: number
          _title: string
        }
        Returns: string
      }
      has_assigned_section: { Args: { _user_id: string }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      has_section_permission: {
        Args: { _action: string; _section: string; _user_id: string }
        Returns: boolean
      }
      is_country_editor: { Args: { _user_id: string }; Returns: boolean }
      is_editorial_staff: { Args: { _user_id: string }; Returns: boolean }
      log_security_event: {
        Args: {
          _action: string
          _details?: Json
          _resource?: string
          _resource_id?: string
          _result?: string
        }
        Returns: string
      }
      mfa_satisfied: { Args: Record<PropertyKey, never>; Returns: boolean }
      mfa_strict: { Args: Record<PropertyKey, never>; Returns: boolean }
      news_document_actor_can_edit: {
        Args: { _actor: string; _news: string }
        Returns: boolean
      }
      purge_expired_community_submissions: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      record_ad_event: {
        Args: {
          _banner_id: string
          _device: string
          _kind: string
          _placement: string
        }
        Returns: boolean
      }
      register_news_view: {
        Args: { _news_id: string; _visitor_hash: string }
        Returns: number
      }
      remove_news_document: {
        Args: { _actor: string; _document: string; _news: string }
        Returns: undefined
      }
      results_priority_map: {
        Args: { _event: string }
        Returns: {
          priority: string
          schedule_item_id: string
        }[]
      }
      results_sync_control: {
        Args: { _action: string; _key: string; _value?: string }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "editor" | "user" | "colaborador" | "lector"
      live_center_status: "upcoming" | "live" | "finished"
      live_result_status: "en_vivo" | "finalizado" | "proxima"
      mvp_gender: "masculino" | "femenino"
      mvp_tier: "elite" | "estrella" | "promesa"
      news_scope: "General" | "Nacional" | "Internacional"
      page_status: "active" | "hidden" | "coming_soon"
      post_status: "draft" | "pending" | "published" | "rejected" | "archived"
      result_doc_status: "borrador" | "provisional" | "oficial" | "oculto"
      result_doc_type:
        | "clasificacion"
        | "resultados"
        | "acta"
        | "medallero"
        | "ranking"
        | "otro"
      schedule_status:
        | "programada"
        | "en_curso"
        | "finalizada"
        | "aplazada"
        | "cancelada"
        | "suspendida"
      visibility_channel: "global_home" | "featured" | "breaking" | "country"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
      app_role: ["admin", "editor", "user", "colaborador", "lector"],
      live_center_status: ["upcoming", "live", "finished"],
      live_result_status: ["en_vivo", "finalizado", "proxima"],
      mvp_gender: ["masculino", "femenino"],
      mvp_tier: ["elite", "estrella", "promesa"],
      news_scope: ["General", "Nacional", "Internacional"],
      page_status: ["active", "hidden", "coming_soon"],
      post_status: ["draft", "pending", "published", "rejected", "archived"],
      result_doc_status: ["borrador", "provisional", "oficial", "oculto"],
      result_doc_type: [
        "clasificacion",
        "resultados",
        "acta",
        "medallero",
        "ranking",
        "otro",
      ],
      schedule_status: [
        "programada",
        "en_curso",
        "finalizada",
        "aplazada",
        "cancelada",
        "suspendida",
      ],
      visibility_channel: ["global_home", "featured", "breaking", "country"],
    },
  },
} as const
