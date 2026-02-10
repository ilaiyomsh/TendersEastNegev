-- =============================================
-- Supabase migration for East Negev Tenders App
-- Run this in the Supabase SQL Editor
-- =============================================

-- 1. Create the tenders table
create table if not exists tenders (
  id bigint generated always as identity primary key,
  title text not null,
  short_description text not null default '',
  full_description text not null default '',
  status text not null default 'פתוח להגשה',
  publish_date date,
  deadline date,
  estimated_budget text default '',
  category text not null default '',
  contact_person text default '',
  contact_email text default '',
  contact_phone text default '',
  links jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

-- 2. Enable Row Level Security
alter table tenders enable row level security;

-- 3. Allow everyone to read tenders
create policy "Anyone can read tenders"
  on tenders for select
  using (true);

-- 4. Only authenticated users can insert
create policy "Authenticated users can insert tenders"
  on tenders for insert
  to authenticated
  with check (true);

-- 5. Only authenticated users can update
create policy "Authenticated users can update tenders"
  on tenders for update
  to authenticated
  using (true)
  with check (true);

-- 6. Only authenticated users can delete
create policy "Authenticated users can delete tenders"
  on tenders for delete
  to authenticated
  using (true);

-- =============================================
-- 7. Seed data (optional - sample tenders)
-- =============================================
insert into tenders (title, short_description, full_description, status, publish_date, deadline, estimated_budget, category, contact_person, contact_email, contact_phone, links)
values
  (
    'מכרז לאספקת שירותי ניקיון',
    'מכרז לאספקת שירותי ניקיון למוסדות חינוך באשכול נגב מזרחי',
    'אשכול נגב מזרחי מזמין בזאת הצעות לאספקת שירותי ניקיון למוסדות חינוך ברשויות האשכול. השירותים כוללים ניקיון יומי של כיתות, מסדרונות, חצרות, שירותים ומשרדים. על המציע לעמוד בכל דרישות המכרז ולהציג ניסיון מוכח של לפחות 3 שנים בתחום.',
    'פתוח להגשה', '2026-01-15', '2026-03-01', '2,500,000 ₪', 'שירותים',
    'יוסי כהן', 'yossi@eastnegev.org.il', '08-6551234',
    '[{"label": "מסמכי המכרז (PDF)", "url": "#"}, {"label": "נספח א'' - מפרט טכני", "url": "#"}, {"label": "נספח ב'' - הצעת מחיר", "url": "#"}]'::jsonb
  ),
  (
    'מכרז לביצוע עבודות פיתוח תשתיות',
    'עבודות פיתוח תשתיות מים וביוב באזור התעשייה',
    'אשכול נגב מזרחי מזמין הצעות לביצוע עבודות פיתוח תשתיות מים וביוב באזור התעשייה המשותף. העבודות כוללות הנחת קווי מים בקוטר 12 אינץ'', הנחת קווי ביוב, בניית תחנת שאיבה, וחיבור למערכות הקיימות. נדרש קבלן רשום בסיווג מתאים.',
    'פתוח להגשה', '2026-01-20', '2026-03-15', '8,000,000 ₪', 'תשתיות',
    'רונית לוי', 'ronit@eastnegev.org.il', '08-6551235',
    '[{"label": "מסמכי המכרז (PDF)", "url": "#"}, {"label": "תוכניות הנדסיות", "url": "#"}, {"label": "כתב כמויות", "url": "#"}, {"label": "תנאי סף", "url": "#"}]'::jsonb
  ),
  (
    'מכרז להפעלת מרכז יום לקשישים',
    'הפעלה וניהול מרכז יום לקשישים ביישובי האשכול',
    'אשכול נגב מזרחי מזמין הצעות להפעלת מרכז יום לקשישים המשרת את יישובי האשכול. המרכז יפעל 5 ימים בשבוע ויכלול: ארוחות, פעילויות העשרה, שירותי הסעה, טיפול סיעודי בסיסי, ופעילויות חברתיות. נדרש ניסיון של 5 שנים לפחות בהפעלת מרכזי יום.',
    'בבדיקה', '2025-12-01', '2026-02-01', '3,200,000 ₪', 'רווחה',
    'מיכל אברהם', 'michal@eastnegev.org.il', '08-6551236',
    '[{"label": "מסמכי המכרז (PDF)", "url": "#"}, {"label": "מפרט שירותים", "url": "#"}]'::jsonb
  ),
  (
    'מכרז לאספקת ציוד מחשוב',
    'אספקת ציוד מחשוב ותוכנות למוסדות האשכול',
    'אשכול נגב מזרחי מזמין הצעות לאספקת ציוד מחשוב הכולל: מחשבים ניידים, מחשבים נייחים, מסכים, מדפסות ורישיונות תוכנה עבור מוסדות החינוך והמשרדים ברשויות האשכול. האספקה תתבצע בשלבים על פני שנת הפעילות.',
    'נסגר', '2025-10-01', '2025-12-15', '1,800,000 ₪', 'טכנולוגיה',
    'דני שמש', 'dani@eastnegev.org.il', '08-6551237',
    '[{"label": "מסמכי המכרז (PDF)", "url": "#"}, {"label": "רשימת ציוד נדרש", "url": "#"}, {"label": "תוצאות המכרז", "url": "#"}]'::jsonb
  ),
  (
    'מכרז לשירותי ייעוץ אסטרטגי',
    'שירותי ייעוץ לתכנון אסטרטגי לפיתוח האשכול',
    'אשכול נגב מזרחי מחפש חברת ייעוץ לליווי תהליך תכנון אסטרטגי רב-שנתי. התהליך יכלול: מיפוי מצב קיים, ניתוח SWOT, גיבוש חזון, הגדרת יעדים אסטרטגיים, בניית תוכנית עבודה רב-שנתית, וליווי שוטף ביישום. נדרש ניסיון בעבודה עם רשויות מקומיות.',
    'פתוח להגשה', '2026-02-01', '2026-04-01', '500,000 ₪', 'ייעוץ',
    'שרה דוד', 'sara@eastnegev.org.il', '08-6551238',
    '[{"label": "מסמכי המכרז (PDF)", "url": "#"}, {"label": "תנאי הסף והדרישות", "url": "#"}]'::jsonb
  ),
  (
    'מכרז להקמת מבנה ציבור',
    'הקמת מבנה רב-תכליתי ביישוב ערד',
    'אשכול נגב מזרחי מזמין הצעות להקמת מבנה ציבור רב-תכליתי ביישוב ערד. המבנה יכלול: אולם רב-תכליתי בשטח 500 מ"ר, 4 חדרי פעילות, משרדים, מטבח ציבורי, ושטחי שירות. הבנייה תתבצע על פי תוכניות אדריכליות שאושרו.',
    'בבדיקה', '2025-11-15', '2026-02-15', '12,000,000 ₪', 'בנייה',
    'אמיר גולן', 'amir@eastnegev.org.il', '08-6551239',
    '[{"label": "מסמכי המכרז (PDF)", "url": "#"}, {"label": "תוכניות אדריכליות", "url": "#"}, {"label": "כתב כמויות", "url": "#"}, {"label": "דו\"ח קרקע", "url": "#"}]'::jsonb
  );
