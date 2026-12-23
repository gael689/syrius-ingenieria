/**
 * Tipos de la base, generados con `generate_typescript_types` (equivalente a
 * `supabase gen types typescript`) contra el proyecto real. Si cambia el
 * esquema en supabase/migrations/, regenerar este archivo en vez de editarlo
 * a mano.
 */

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "14.15";
  };
  public: {
    Tables: {
      categorias: {
        Row: {
          catalogo_url: string | null;
          columnas: number;
          created_at: string;
          cta_texto: string | null;
          cta_titulo: string | null;
          descripcion: string | null;
          id: string;
          imagen: string;
          imagen_alt: string | null;
          lead: string | null;
          marca: string | null;
          nombre: string;
          orden: number;
          parent_id: string | null;
          publicado: boolean;
          resumen: string | null;
          ruta: string;
          seo_desc: string | null;
          seo_title: string | null;
          slug: string;
          tipo: string;
          titulo_pagina: string;
          updated_at: string;
        };
        Insert: {
          catalogo_url?: string | null;
          columnas?: number;
          created_at?: string;
          cta_texto?: string | null;
          cta_titulo?: string | null;
          descripcion?: string | null;
          id?: string;
          imagen: string;
          imagen_alt?: string | null;
          lead?: string | null;
          marca?: string | null;
          nombre: string;
          orden?: number;
          parent_id?: string | null;
          publicado?: boolean;
          resumen?: string | null;
          // La calcula el trigger categorias_set_ruta (BEFORE INSERT) a partir
          // de slug/parent_id: nunca hace falta pasarla a mano.
          ruta?: string;
          seo_desc?: string | null;
          seo_title?: string | null;
          slug: string;
          tipo: string;
          titulo_pagina: string;
          updated_at?: string;
        };
        Update: {
          catalogo_url?: string | null;
          columnas?: number;
          created_at?: string;
          cta_texto?: string | null;
          cta_titulo?: string | null;
          descripcion?: string | null;
          id?: string;
          imagen?: string;
          imagen_alt?: string | null;
          lead?: string | null;
          marca?: string | null;
          nombre?: string;
          orden?: number;
          parent_id?: string | null;
          publicado?: boolean;
          resumen?: string | null;
          ruta?: string;
          seo_desc?: string | null;
          seo_title?: string | null;
          slug?: string;
          tipo?: string;
          titulo_pagina?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "categorias_parent_id_fkey";
            columns: ["parent_id"];
            isOneToOne: false;
            referencedRelation: "categorias";
            referencedColumns: ["id"];
          },
        ];
      };
      clientes: {
        Row: {
          created_at: string;
          escala: number;
          id: string;
          invertir: boolean;
          logo: string;
          nombre: string;
          orden: number;
          publicado: boolean;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          escala?: number;
          id?: string;
          invertir?: boolean;
          logo: string;
          nombre: string;
          orden?: number;
          publicado?: boolean;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          escala?: number;
          id?: string;
          invertir?: boolean;
          logo?: string;
          nombre?: string;
          orden?: number;
          publicado?: boolean;
          updated_at?: string;
        };
        Relationships: [];
      };
      eventos: {
        Row: {
          creado_en: string;
          dispositivo: string;
          id: number;
          origen: string | null;
          ruta: string;
          sesion: string;
          tipo: string;
        };
        Insert: {
          creado_en?: string;
          dispositivo: string;
          id?: never;
          origen?: string | null;
          ruta: string;
          sesion: string;
          tipo: string;
        };
        Update: {
          creado_en?: string;
          dispositivo?: string;
          id?: never;
          origen?: string | null;
          ruta?: string;
          sesion?: string;
          tipo?: string;
        };
        Relationships: [];
      };
      linkedin_posts: {
        Row: {
          created_at: string;
          embed_url: string;
          id: string;
          orden: number;
          publicado: boolean;
          titulo: string;
          updated_at: string;
          url_post: string;
        };
        Insert: {
          created_at?: string;
          embed_url: string;
          id?: string;
          orden?: number;
          publicado?: boolean;
          titulo?: string;
          updated_at?: string;
          url_post: string;
        };
        Update: {
          created_at?: string;
          embed_url?: string;
          id?: string;
          orden?: number;
          publicado?: boolean;
          titulo?: string;
          updated_at?: string;
          url_post?: string;
        };
        Relationships: [];
      };
      productos_destacados: {
        Row: {
          created_at: string;
          descripcion: string;
          id: string;
          imagen: string;
          nombre: string;
          orden: number;
          publicado: boolean;
          slug: string;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          descripcion: string;
          id?: string;
          imagen: string;
          nombre: string;
          orden?: number;
          publicado?: boolean;
          slug: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          descripcion?: string;
          id?: string;
          imagen?: string;
          nombre?: string;
          orden?: number;
          publicado?: boolean;
          slug?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      servicios: {
        Row: {
          bullets: string[];
          created_at: string;
          id: string;
          orden: number;
          publicado: boolean;
          slug: string;
          texto: string;
          texto_bloqueado: boolean;
          titulo: string;
          updated_at: string;
        };
        Insert: {
          bullets?: string[];
          created_at?: string;
          id?: string;
          orden?: number;
          publicado?: boolean;
          slug: string;
          texto: string;
          texto_bloqueado?: boolean;
          titulo: string;
          updated_at?: string;
        };
        Update: {
          bullets?: string[];
          created_at?: string;
          id?: string;
          orden?: number;
          publicado?: boolean;
          slug?: string;
          texto?: string;
          texto_bloqueado?: boolean;
          titulo?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      eliminar_imagen_storage: { Args: { p_ruta: string }; Returns: undefined };
      resumen_analitica: { Args: { p_dias: number }; Returns: Json };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};
