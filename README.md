# REVA Furniture & Interiors

> **Tagline:** *From Concept to Comfort*  
> **Founder:** Mr. Kishor Suthar  
> **Studio Coordinates:** Plot No. 108, 1st Floor, Sector 5, Gandhidham, Kutch, Gujarat - 370201  
> **Direct Contact:** +91-8849110111 | +91-9427719745  
> **Email:** revafurnishers23@gmail.com  
> **Instagram:** @revaainteriors  

---

## Brand Identity & Aesthetic
Crafted with the exact corporate identity from the visiting card:
- **Deep Emerald Green:** `#064A40`
- **Champagne Gold:** `#E9D49B`
- **Warm Ivory:** `#F5F0E4`
- **Charcoal:** `#252525`
- **Pure White:** `#FFFFFF`

Includes the authentic REVA house-monogram vector logo, refined typography, and line-art iconography (Wardrobe, Double Bed, Lamp, Sofa).

---

## Key Features

### 1. Five Main Customer-Facing Pages
1. **Home (`/`)**:
   - Cinematic luxury hero section with interactive 3D Furniture Showroom Studio (Three.js, React Three Fiber, Drei)
   - Real-time material customization: Signature Emerald, Champagne Bouclé, Warm Ivory Wool, Charcoal Velvet
   - Founder statement by Mr. Kishor Suthar
   - Complete Interior Solutions showcase (Turnkey Projects, Custom Furniture, Sofa Sets, Curtains, Beds & Wardrobes, POP Work, Electrical Work, Interior Design)
   - Featured furniture collection & latest interior projects
   - Why Discerning Clients Choose REVA
   - Interactive Consultation Request form (submits live into Admin)
2. **Furniture / Products (`/products`)**:
   - Complete furniture catalogue with 12+ luxury items
   - Category filters (Sofas, Beds, Wardrobes, Dining Tables, Chairs, TV Units, Cabinets, Custom Furniture, Other Furniture)
   - Real-time search, sorting (featured, price, newest), in-stock filtering
   - Detailed product view modal with multiple photographs, dimensions, materials, finish, and warranty
   - WhatsApp enquiry buttons with prefilled product message
3. **Projects / Portfolio (`/portfolio`)**:
   - Showcase of turnkey residences, penthouses, executive offices, and modular kitchens
   - Interactive Before-and-After transformation slider
   - Project scope badges and full gallery modal
4. **About Us (`/about`)**:
   - Brand philosophy: "From Concept to Comfort"
   - In-depth introduction to founder Mr. Kishor Suthar
   - 5-step systematic turnkey execution process
5. **Contact Us (`/contact`)**:
   - Official Gandhidham studio address, phone numbers, email, and Instagram
   - Working contact form that persists into the Admin Enquiry desk
   - Interactive Google Maps embed with Gandhidham coordinates

### 2. Admin Management Dashboard (`/admin`)
- **Presentation Login**: Local authentication for client presentation (`admin@reva.com` / `reva@2025` or `kishor` / `reva2025`).
- **Dashboard Overview**: Metrics on total products, stock availability, active projects, and leads.
- **Product Management**: Add, edit, delete products, upload photos, adjust prices, toggle availability, mark featured/published.
- **Project Management**: Add/edit turnkey projects, upload photos, configure scope tags, and manage Before/After images.
- **Media Library**: Powered by browser **IndexedDB** for high-resolution image uploads with zero localStorage quota restrictions.
- **Enquiry Management**: View enquiries submitted by customers, change status (Pending / Contacted / Completed), and 1-click WhatsApp customer messaging.
- **Website Content Editor**: Live editing of hero headlines, about text, phone numbers, and WhatsApp routing destination.
- **Settings & Reset**: One-click reset to pristine demo defaults with confirmation prompt.

---

## Local Development Instructions

### Prerequisites
- Node.js (v18+ or v20+)
- npm

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production
```bash
npm run build
npm run start
```

---

## Phase 2 Backend Migration
Please refer to [PHASE_2_INTEGRATION.md](file:///d:/prince%20project/kishor%20suthar/PHASE_2_INTEGRATION.md) for database schemas and integration guides for Supabase / PostgreSQL.
