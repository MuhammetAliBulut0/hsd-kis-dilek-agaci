-- ============================================================
-- Kış Dilek Ağacı — Supabase kurulumu
-- Supabase > SQL Editor'a tamamını yapıştırıp "Run" deyin.
-- DİKKAT: Baştaki DROP satırları eski denemelerden kalan tabloları siler.
-- Festival başladıktan sonra bu dosyayı tekrar ÇALIŞTIRMAYIN.
-- ============================================================

drop view if exists public.ornaments_public;
drop view if exists public.light_count;
drop table if exists public.notes cascade;
drop table if exists public.light_presses cascade;
drop table if exists public.banned_words cascade;
drop table if exists public.admins cascade;

-- ---------- Yöneticiler ----------
-- Authentication > Users bölümünden kullanıcıyı oluşturun, e-postasını buraya ekleyin.
create table public.admins (email text primary key);
alter table public.admins enable row level security;   -- dışarıdan okunamaz/yazılamaz; is_admin() içeriden okur
-- insert into public.admins (email) values ('malibulut@stu.aydin.edu.tr');

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where lower(email) = lower(auth.jwt() ->> 'email'));
$$;

-- ---------- Notlar / süsler ----------
create table public.notes (
  id uuid primary key,
  code text not null unique check (code ~ '^[A-Z0-9]{5}$'),
  type text not null default 'dilek' check (type in ('dilek','hedef')),
  capsule_at timestamptz,                      -- zaman kapsülünün açılacağı an (yoksa boş)
  share_ok boolean not null default false,    -- sosyal medyada (isimsiz) paylaşım onayı
  share_consent_at timestamptz,                -- onayın verildiği an
  updated_at timestamptz,                      -- not sonradan güncellendiyse
  full_name text check (char_length(full_name) <= 80),   -- kimlik bilgileri (yalnızca yöneticiler görür)
  org text check (char_length(org) <= 100),
  leader text check (char_length(leader) <= 80),
  share_name boolean not null default false,              -- medya paylaşımında ad yazılabilir mi
  kind text not null check (kind in ('ball','star','heart','flake','bell','cane','gift','icicle')),
  color text not null check (color ~ '^#[0-9a-fA-F]{6}$'),
  finish text not null default 'gloss' check (finish in ('gloss','matte','glitter')),
  x real not null check (x between -4 and 4),
  y real not null check (y between 0 and 8),
  z real not null check (z between -4 and 4),
  note text not null check (char_length(btrim(note)) between 1 and 240),
  hidden boolean not null default false,       -- yönetici gizlerse ağaçtan kalkar
  redeemed_at timestamptz,                     -- süs kodu kullanıldıysa
  created_at timestamptz not null default now()
);
alter table public.notes enable row level security;

create policy "herkes ekleyebilir" on public.notes for insert to anon, authenticated
  with check (hidden = false and redeemed_at is null);
create policy "yonetici okur" on public.notes for select to authenticated using (public.is_admin());
create policy "yonetici gunceller" on public.notes for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "yonetici siler" on public.notes for delete to authenticated using (public.is_admin());

-- Herkese açık: yalnızca süs bilgisi, not metni ve kod YOK
create view public.ornaments_public as
  select id, type, kind, color, finish, x, y, z, created_at from public.notes where not hidden;
grant select on public.ornaments_public to anon, authenticated;

-- ---------- Küfür filtresi ----------
-- whole = true  -> kelimenin kendisi (ör. "am" yakalanır, "ama" yakalanmaz)
-- whole = false -> bu harflerle başlayan her kelime
create table public.banned_words (word text primary key, whole boolean not null default true);
alter table public.banned_words enable row level security;
create policy "yonetici yonetir" on public.banned_words for all to authenticated using (public.is_admin()) with check (public.is_admin());

insert into public.banned_words (word, whole) values
 ('am',true),('amk',true),('amq',true),('aq',true),('mk',true),('mq',true),('oç',true),('oc',true),('piç',true),('pic',true),
 ('göt',true),('got',true),('götü',true),('götün',true),('sik',true),('sikim',true),('sikik',true),('sikem',true),
 ('yarak',true),('yarrak',true),('ibne',true),('kahpe',true),('pezevenk',true),('gavat',true),('yavşak',true),('yavsak',true),
 ('şerefsiz',true),('serefsiz',true),('amcık',true),('amcik',true),('puşt',true),('pust',true),
 ('kaltak',true),('sürtük',true),('surtuk',true),('dalyarak',true),('taşak',true),('tasak',true),('daşşak',true),('dassak',true),
 ('orospu',false),('orosbu',false),('sikt',false),('siker',false),('sikiş',false),('sikis',false),('sikey',false),('yarra',false),
 ('amcı',false),('amci',false),('götver',false),('gotver',false),('pezeveng',false),('ibnel',false),('kahpel',false),('yavşa',false),
 ('şerefsi',false),('serefsi',false),('amına',false),('amina',false),('anan',false),('avradı',false),('avradi',false)
on conflict (word) do update set whole = excluded.whole;

create or replace function public.check_note() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  t text; t2 text; w record; pat text;
begin
  t := translate(lower(new.note), '0@4315$7', 'oaaeisst');
  t2 := regexp_replace(t, '(.)\1+', '\1', 'g');   -- "ammmk" -> "amk"
  for w in select word, whole from public.banned_words loop
    pat := '(^|[^[:alnum:]çğıöşü])' || w.word || case when w.whole then '($|[^[:alnum:]çğıöşü])' else '' end;
    if t ~ pat or t2 ~ pat then
      raise exception 'uygunsuz_icerik' using errcode = 'P0001';
    end if;
  end loop;
  return new;
end $$;

create trigger notes_check before insert or update of note on public.notes
  for each row execute function public.check_note();

-- ---------- Zaman kapsülü ----------
-- Kod ile sorulur; not yalnızca seçilen tarih geldiyse döner.
create or replace function public.open_capsule(p_code text)
returns table(status text, note text, type text, unlock_at timestamptz, created_at timestamptz)
language plpgsql stable security definer set search_path = public as $$
declare r public.notes;
begin
  select * into r from public.notes n where n.code = upper(p_code) and not n.hidden;
  if not found then return query select 'none'::text, null::text, null::text, null::timestamptz, null::timestamptz; return; end if;
  if r.capsule_at is null then return query select 'nocap'::text, null::text, null::text, null::timestamptz, null::timestamptz; return; end if;
  if r.capsule_at > now() then return query select 'locked'::text, null::text, null::text, r.capsule_at, null::timestamptz; return; end if;
  return query select 'open'::text, r.note, r.type, r.capsule_at, r.created_at;
end $$;
revoke all on function public.open_capsule(text) from public;
grant execute on function public.open_capsule(text) to anon, authenticated;

-- ---------- Notu güncelle (süs koduyla) ----------
create or replace function public.update_note(p_code text, p_note text) returns text
language plpgsql volatile security definer set search_path = public as $$
begin
  if p_note is null or char_length(btrim(p_note)) not between 1 and 240 then return 'invalid'; end if;
  update public.notes set note = btrim(p_note), updated_at = now() where code = upper(p_code) and not hidden;
  if not found then return 'none'; end if;
  return 'ok';
end $$;
revoke all on function public.update_note(text, text) from public;
grant execute on function public.update_note(text, text) to anon, authenticated;

-- ---------- Işıkları yak ----------
create table public.light_presses (id bigserial primary key, created_at timestamptz not null default now());
alter table public.light_presses enable row level security;
create policy "herkes basabilir" on public.light_presses for insert to anon, authenticated with check (true);

create view public.light_count as select count(*)::int as n from public.light_presses;
grant select on public.light_count to anon, authenticated;
grant usage, select on sequence public.light_presses_id_seq to anon, authenticated;
