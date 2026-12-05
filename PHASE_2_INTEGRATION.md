# REVA Furniture & Interiors — Phase 2 Backend Integration Guide

## 1. Overview
During **Phase 1**, REVA Furniture & Interiors is developed as a complete, fully functional, standalone web application. It connects the 5 customer-facing pages and the Admin Dashboard through a centralized service abstraction layer (`ProductService`, `ProjectService`, `EnquiryService`, `WebsiteSettingsService`, `MediaService`, and `AuthService`) backed by browser **LocalStorage** and **IndexedDB** (for high-resolution photography).

No frontend components directly touch storage APIs; they all interact through these service classes and the reactive `DataContext`.

When transitioning to **Phase 2** (after client presentation and approval), you will replace the local persistence layer with a cloud backend (e.g., Supabase / PostgreSQL, Cloud Storage, and JWT Auth).

---

## 2. Target Database Schema (PostgreSQL / Supabase)

### Table: `products`
```sql
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  description TEXT NOT NULL,
  price NUMERIC(12, 2) NOT NULL DEFAULT 0,
  price_on_request BOOLEAN NOT NULL DEFAULT FALSE,
  stock_quantity INTEGER NOT NULL DEFAULT 1,
  is_available BOOLEAN NOT NULL DEFAULT TRUE,
  images TEXT[] NOT NULL DEFAULT '{}',
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  dimensions VARCHAR(255),
  materials TEXT,
  finish VARCHAR(255),
  warranty VARCHAR(255),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Table: `projects`
```sql
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  description TEXT NOT NULL,
  location VARCHAR(255) NOT NULL,
  year VARCHAR(50) NOT NULL,
  cover_image TEXT NOT NULL,
  images TEXT[] NOT NULL DEFAULT '{}',
  scope_of_work TEXT[] NOT NULL DEFAULT '{}',
  before_after JSONB DEFAULT '[]'::jsonb,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  client_type VARCHAR(100),
  completion_time VARCHAR(100),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Table: `enquiries`
```sql
CREATE TABLE enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  email VARCHAR(255),
  service VARCHAR(255) NOT NULL,
  message TEXT,
  status VARCHAR(50) DEFAULT 'pending', -- 'pending' | 'contacted' | 'completed'
  product_interested VARCHAR(255),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Table: `website_settings`
```sql
CREATE TABLE website_settings (
  id VARCHAR(50) PRIMARY KEY DEFAULT 'current',
  hero_heading TEXT NOT NULL,
  hero_subtitle TEXT NOT NULL,
  hero_banner_images TEXT[] NOT NULL,
  about_headline TEXT NOT NULL,
  about_text TEXT NOT NULL,
  about_philosophy TEXT NOT NULL,
  about_process JSONB NOT NULL,
  contact_phone1 VARCHAR(50) NOT NULL,
  contact_phone2 VARCHAR(50),
  contact_email VARCHAR(255) NOT NULL,
  contact_address TEXT NOT NULL,
  whatsapp_number VARCHAR(50) NOT NULL,
  instagram_handle VARCHAR(100),
  google_maps_embed_url TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## 3. Step-by-Step Service Replacement

### Step 1: Install Supabase Client / Database Driver
```bash
npm install @supabase/supabase-js
```

### Step 2: Initialize Supabase Client (`src/lib/supabaseClient.ts`)
```typescript
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
```

### Step 3: Replace `ProductService.ts`
Replace the local methods in `src/services/ProductService.ts` with Supabase calls:
```typescript
export class ProductService {
  static async getAll(): Promise<Product[]> {
    const { data, error } = await supabase.from('products').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  }
  // Implement create, update, delete using supabase.from('products')
}
```

### Step 4: Replace `MediaService.ts` with Cloud Storage (e.g. S3 or Supabase Storage)
```typescript
export class MediaService {
  static async upload(file: File): Promise<MediaItem> {
    const fileName = `${Date.now()}-${file.name}`;
    const { data, error } = await supabase.storage.from('furniture-media').upload(fileName, file);
    if (error) throw error;
    const { data: publicUrlData } = supabase.storage.from('furniture-media').getPublicUrl(fileName);
    return {
      id: fileName,
      name: file.name,
      dataUrl: publicUrlData.publicUrl,
      size: file.size,
      type: file.type,
      uploadedAt: new Date().toISOString(),
    };
  }
}
```

### Step 5: Replace `AuthService.ts` with Supabase Auth or NextAuth.js
Replace the local presentation authentication with real session cookies and MFA if needed:
```typescript
export class AuthService {
  static async login(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    return { success: !error, message: error?.message || 'Success' };
  }
  static async logout() {
    await supabase.auth.signOut();
  }
}
```

---

## 4. Zero Frontend Component Changes
Because every customer-facing page (`/`, `/products`, `/portfolio`, `/about`, `/contact`) and Admin route (`/admin`, `/admin/products`, `/admin/enquiries`, etc.) relies solely on `useData()`, **no component UI needs to be re-engineered**.
Only the five service files in `src/services/` will be updated to fetch from remote APIs!
