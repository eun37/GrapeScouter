-- 기준 캐릭터(1포도 / 1콩)와 그 전투력을 저장하는 테이블
-- Supabase 대시보드 > SQL Editor 에서 실행하세요.
create table if not exists public.reference_power (
  key        text primary key,             -- 'podo' | 'bean'
  ocid       text not null,                -- 기준 캐릭터의 ocid
  power      bigint,                       -- 마지막으로 갱신된 전투력 (갱신 전에는 null)
  updated_at timestamptz not null default now()  -- 마지막 갱신 시도 시각 (TTL 3분 기준)
);

-- RLS를 켜고 정책을 만들지 않으면 anon 키로는 읽기/쓰기가 모두 막힙니다.
-- 접근은 서버(Vercel Function)에서 service_role 키로만 합니다.
alter table public.reference_power enable row level security;

-- 서버(service_role)에만 권한을 준다. Supabase 프로젝트 생성 시
-- "Grant API access to new tables automatically"를 꺼도 동작하도록 명시적으로 부여.
grant select, update on public.reference_power to service_role;

-- updated_at 을 'epoch' 으로 넣어서 첫 요청 때 바로 갱신되게 한다.
insert into public.reference_power (key, ocid, updated_at) values
  ('podo', 'c5bc6048ce6b33728fce893890bc431defe8d04e6d233bd35cf2fabdeb93fb0d', 'epoch'),
  ('bean', 'c7a63ee5962a01a7f5ba258560fbd27befe8d04e6d233bd35cf2fabdeb93fb0d', 'epoch')
on conflict (key) do nothing;
