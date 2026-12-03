-- ============================================================
-- Kış Dilek Ağacı — GÜNCELLEME: kimlik bilgileri (ad soyad, üniversite/kulüp, elçi/bölge lideri)
-- Veritabanını DAHA ÖNCE kurduysan yalnızca BUNU çalıştır. Mevcut notlar silinmez.
-- (supabase.sql'i yeni kuruyorsan buna gerek yok, içinde zaten var.)
-- ============================================================
alter table public.notes add column if not exists full_name text;
alter table public.notes add column if not exists org text;
alter table public.notes add column if not exists leader text;
alter table public.notes add column if not exists share_name boolean not null default false;
alter table public.notes drop constraint if exists notes_full_name_len;
alter table public.notes add constraint notes_full_name_len check (char_length(full_name) <= 80);
alter table public.notes drop constraint if exists notes_org_len;
alter table public.notes add constraint notes_org_len check (char_length(org) <= 100);
alter table public.notes drop constraint if exists notes_leader_len;
alter table public.notes add constraint notes_leader_len check (char_length(leader) <= 80);
-- Not: herkese açık görünüm (ornaments_public) bu sütunları İÇERMEZ; isimler dışarıdan okunamaz.
