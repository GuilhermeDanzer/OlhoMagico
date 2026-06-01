export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      properties: {
        Row: {
          place_id: string;
          formatted_address: string;
          name: string | null;
          location: unknown;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          place_id: string;
          formatted_address: string;
          name?: string | null;
          location: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          place_id?: string;
          formatted_address?: string;
          name?: string | null;
          location?: string;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      reviews: {
        Row: {
          id: string;
          place_id: string;
          infraestrutura: number;
          isolamento_acustico: number;
          luz_solar: number;
          texto: string;
          anonymous_user_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          place_id: string;
          infraestrutura: number;
          isolamento_acustico: number;
          luz_solar: number;
          texto: string;
          anonymous_user_id: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          place_id?: string;
          infraestrutura?: number;
          isolamento_acustico?: number;
          luz_solar?: number;
          texto?: string;
          anonymous_user_id?: string;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "reviews_place_id_fkey";
            columns: ["place_id"];
            isOneToOne: false;
            referencedRelation: "properties";
            referencedColumns: ["place_id"];
          },
        ];
      };
    };
    Views: {
      property_ratings_summary: {
        Row: {
          place_id: string;
          name: string | null;
          formatted_address: string;
          total_reviews: number;
          avg_infraestrutura: number | null;
          avg_isolamento_acustico: number | null;
          avg_luz_solar: number | null;
          avg_geral: number | null;
        };
        Relationships: [];
      };
    };
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}

export type Property = Database["public"]["Tables"]["properties"]["Row"];
export type Review = Database["public"]["Tables"]["reviews"]["Row"];
export type PropertyRatingsSummary =
  Database["public"]["Views"]["property_ratings_summary"]["Row"];
