# Web Store Projects - เว็บไซต์ขายโปรเจกต์สำเร็จรูป

เว็บไซต์สำหรับขายโปรเจกต์เว็บไซต์สำเร็จรูป เช่น ระบบจัดการรถมือสอง, E-commerce และแอปพลิเคชันอื่นๆ

## 🚀 เทคโนโลยีที่ใช้

- **Next.js 14** (App Router)
- **TypeScript**
- **TailwindCSS**
- **Framer Motion** (Animation)
- **Static JSON** (Data Source)

## 📁 โครงสร้างโปรเจกต์

```
/
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── projects/          # Projects pages
│   ├── about/             # About page
│   └── contact/           # Contact page
├── components/            # React components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── HeroSection.tsx
│   └── ProjectCard.tsx
├── data/                  # Static data
│   └── projects.json
├── types/                 # TypeScript types
│   └── index.ts
└── public/               # Static assets
    └── images/
```

## 🛠️ การติดตั้งและรัน

1. **ติดตั้ง dependencies**

   ```bash
   npm install
   ```

2. **รันในโหมด development**

   ```bash
   npm run dev
   ```

3. **Build สำหรับ production**

   ```bash
   npm run build
   ```

4. **Export static files (สำหรับ Vercel)**
   ```bash
   npm run build
   ```

## 📝 การเพิ่มโปรเจกต์ใหม่

เพิ่มโปรเจกต์ใหม่ในไฟล์ `data/projects.json`:

```json
{
  "id": "your-project-id",
  "title": "ชื่อโปรเจกต์",
  "slug": "your-project-slug",
  "price": 3000,
  "description": "คำอธิบายโปรเจกต์",
  "features": ["ฟีเจอร์ 1", "ฟีเจอร์ 2"],
  "tags": ["Next.js", "React"],
  "thumbnail": "/images/projects/your-project.png",
  "demoUrl": "https://demo-url.com",
  "githubUrl": "https://github.com/username/repo"
}
```

## 🎨 การปรับแต่ง

### สีหลัก

แก้ไขใน `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    50: '#eff6ff',
    500: '#3b82f6',
    600: '#2563eb',
    700: '#1d4ed8',
  }
}
```

### Animation

ใช้ Framer Motion ใน components:

```typescript
import { motion } from "framer-motion";

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  Content
</motion.div>;
```

## 📱 Responsive Design

เว็บไซต์รองรับ:

- **Mobile**: 320px+
- **Tablet**: 768px+
- **Desktop**: 1024px+

## 🚀 การ Deploy

### Vercel (แนะนำ)

1. Push โค้ดไปยัง GitHub
2. เชื่อมต่อกับ Vercel
3. Deploy อัตโนมัติ

### Static Export

```bash
npm run build
# ไฟล์จะอยู่ใน out/
```

## 📞 การติดต่อ

- **อีเมล**: contact@webstore.com
- **โทร**: 081-234-5678
- **เวลาทำการ**: จันทร์-ศุกร์ 9:00-18:00

## 📄 License

MIT License - ดูรายละเอียดใน [LICENSE](LICENSE)
