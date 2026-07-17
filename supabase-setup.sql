-- ==========================================
-- ALYA LAW FIRM - SUPABASE DATABASE SCHEMA
-- Best Practice SQL Setup with Row Level Security (RLS)
-- ==========================================

-- --------------------------------------------------
-- 1. EXTENSIONS & SETUP
-- --------------------------------------------------
-- Enable uuid-ossp for random UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- --------------------------------------------------
-- 2. TABLE: PROJECTS (PROYEK / HUKUM SHOWCASE)
-- --------------------------------------------------
CREATE TABLE IF NOT EXISTS public.projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    description TEXT NOT NULL,
    image_url TEXT,
    client_name TEXT,
    date_completed DATE,
    status TEXT NOT NULL DEFAULT 'Selesai' CHECK (status IN ('Selesai', 'Berjalan')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;

-- Policies for projects
-- Public: Can read project details
CREATE POLICY "Allow public read-only access to projects" 
    ON public.projects 
    FOR SELECT 
    USING (true);

-- Authenticated: Can manage projects (Insert, Update, Delete)
CREATE POLICY "Allow authenticated users full access to projects" 
    ON public.projects 
    FOR ALL 
    TO authenticated 
    USING (true) 
    WITH CHECK (true);


-- --------------------------------------------------
-- 3. TABLE: TEAM (TIM ADVOKAT & PARTNERS)
-- --------------------------------------------------
CREATE TABLE IF NOT EXISTS public.team (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    role TEXT NOT NULL,
    bio TEXT NOT NULL,
    image_url TEXT,
    email TEXT NOT NULL UNIQUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.team ENABLE ROW LEVEL SECURITY;

-- Policies for team
CREATE POLICY "Allow public read-only access to team" 
    ON public.team 
    FOR SELECT 
    USING (true);

CREATE POLICY "Allow authenticated users full access to team" 
    ON public.team 
    FOR ALL 
    TO authenticated 
    USING (true) 
    WITH CHECK (true);


-- --------------------------------------------------
-- 4. TABLE: ARTICLES (KUMPULAN ARTIKEL & EDUKASI HUKUM)
-- --------------------------------------------------
CREATE TABLE IF NOT EXISTS public.articles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    excerpt TEXT NOT NULL,
    content TEXT NOT NULL,
    category TEXT NOT NULL,
    image_url TEXT,
    author TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;

-- Policies for articles
CREATE POLICY "Allow public read-only access to articles" 
    ON public.articles 
    FOR SELECT 
    USING (true);

CREATE POLICY "Allow authenticated users full access to articles" 
    ON public.articles 
    FOR ALL 
    TO authenticated 
    USING (true) 
    WITH CHECK (true);


-- --------------------------------------------------
-- 5. TABLE: CONSULTATIONS (FORM KONSULTASI MASUK)
-- --------------------------------------------------
CREATE TABLE IF NOT EXISTS public.consultations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    message TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Baru' CHECK (status IN ('Baru', 'Dihubungi', 'Selesai')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.consultations ENABLE ROW LEVEL SECURITY;

-- Policies for consultations
-- Public: Can ONLY insert/submit consultation requests
CREATE POLICY "Allow public to submit consultations" 
    ON public.consultations 
    FOR INSERT 
    WITH CHECK (true);

-- Authenticated: Can view, update, delete consultation records
CREATE POLICY "Allow authenticated users full access to consultations" 
    ON public.consultations 
    FOR ALL 
    TO authenticated 
    USING (true) 
    WITH CHECK (true);


-- --------------------------------------------------
-- 6. AUTOMATIC UPDATED_AT TRIGGER FUNCTION
-- --------------------------------------------------
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply update trigger to tables
CREATE TRIGGER trigger_projects_updated_at
    BEFORE UPDATE ON public.projects
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER trigger_team_updated_at
    BEFORE UPDATE ON public.team
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER trigger_articles_updated_at
    BEFORE UPDATE ON public.articles
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER trigger_consultations_updated_at
    BEFORE UPDATE ON public.consultations
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();


-- --------------------------------------------------
-- 7. STORAGE BUCKET CONFIGURATION (FOR PROJECT IMAGES)
-- --------------------------------------------------
-- Ensure storage bucket 'alya-law-firm' is created and set to public
-- Note: This is usually done via Supabase dashboard or sql trigger below:

INSERT INTO storage.buckets (id, name, public)
VALUES ('alya-law-firm', 'alya-law-firm', true)
ON CONFLICT (id) DO NOTHING;

-- Policies for storage.objects in bucket 'alya-law-firm'
CREATE POLICY "Allow public to view alya-law-firm images"
    ON storage.objects FOR SELECT
    USING (bucket_id = 'alya-law-firm');

CREATE POLICY "Allow authenticated users to upload to alya-law-firm"
    ON storage.objects FOR INSERT
    TO authenticated
    WITH CHECK (bucket_id = 'alya-law-firm');

CREATE POLICY "Allow authenticated users to update/delete alya-law-firm images"
    ON storage.objects FOR UPDATE
    TO authenticated
    USING (bucket_id = 'alya-law-firm');

CREATE POLICY "Allow authenticated users to delete alya-law-firm images"
    ON storage.objects FOR DELETE
    TO authenticated
    USING (bucket_id = 'alya-law-firm');
