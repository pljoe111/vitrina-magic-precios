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
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      access_codes: {
        Row: {
          code: string
          created_at: string
          expires_at: string
          id: string
          is_active: boolean
          label: string | null
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          expires_at: string
          id?: string
          is_active?: boolean
          label?: string | null
        }
        Update: {
          code?: string
          created_at?: string
          expires_at?: string
          id?: string
          is_active?: boolean
          label?: string | null
        }
        Relationships: []
      }
      app_settings: {
        Row: {
          key: string
          updated_at: string
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          value: NonNullable<Json>
        }
        Update: {
          key?: string
          updated_at?: string
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      leads: {
        Row: {
          city: string
          clinic_name: string | null
          consent: boolean
          country: string
          created_at: string
          email: string
          full_name: string
          id: string
          interests: string[]
          lead_classification: string
          lead_score: number
          main_intent: string
          offers_peptides: boolean
          patients_per_month: string
          phone: string
          practice_type: string
          profession: string
          role: string
          specialty: string | null
          uses_glp1: boolean
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          city: string
          clinic_name?: string | null
          consent?: boolean
          country: string
          created_at?: string
          email: string
          full_name: string
          id?: string
          interests?: string[]
          lead_classification?: string
          lead_score?: number
          main_intent: string
          offers_peptides?: boolean
          patients_per_month: string
          phone: string
          practice_type: string
          profession: string
          role: string
          specialty?: string | null
          uses_glp1?: boolean
          whatsapp?: string | null
        }
        Update: {
          city?: string
          clinic_name?: string | null
          consent?: boolean
          country?: string
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          interests?: string[]
          lead_classification?: string
          lead_score?: number
          main_intent?: string
          offers_peptides?: boolean
          patients_per_month?: string
          phone?: string
          practice_type?: string
          profession?: string
          role?: string
          specialty?: string | null
          uses_glp1?: boolean
          whatsapp?: string | null
        }
        Relationships: []
      }
      quotes: {
        Row: {
          client_name: string
          created_at: string
          data: NonNullable<Json>
          id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_name?: string
          created_at?: string
          data: NonNullable<Json>
          id?: string
          title?: string
          updated_at?: string
        }
        Update: {
          client_name?: string
          created_at?: string
          data?: NonNullable<Json>
          id?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      test_batches: {
        Row: {
          batch_number: string
          coa_label: string | null
          coa_url: string | null
          contaminants: string | null
          created_at: string
          endotoxins: string | null
          exp_date: string | null
          id: string
          lab_partner_url: string | null
          lot_number: string
          potency: string | null
          product_id: string
          product_name: string
          purity: number | null
          status: string
          sterility: string | null
          test_date: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          batch_number: string
          coa_label?: string | null
          coa_url?: string | null
          contaminants?: string | null
          created_at?: string
          endotoxins?: string | null
          exp_date?: string | null
          id?: string
          lab_partner_url?: string | null
          lot_number: string
          potency?: string | null
          product_id: string
          product_name: string
          purity?: number | null
          status?: string
          sterility?: string | null
          test_date?: string | null
          updated_at?: string
        }
        Update: {
          batch_number?: string
          coa_label?: string | null
          coa_url?: string | null
          contaminants?: string | null
          created_at?: string
          endotoxins?: string | null
          exp_date?: string | null
          id?: string
          lab_partner_url?: string | null
          lot_number?: string
          potency?: string | null
          product_id?: string
          product_name?: string
          purity?: number | null
          status?: string
          sterility?: string | null
          test_date?: string | null
          updated_at?: string
        }
        Relationships: []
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
    Enums: {},
  },
} as const
