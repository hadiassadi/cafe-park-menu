// 🎯 پچ ۷۸ — کانفیگ ESLint برای eslint-config-next@16
// از Next.js 16 به بعد، eslint-config-next خروجی flat config بومی دارد
// (آرایه) و باید مستقیم import شود. FlatCompat برای این نسخه منسوخ است —
// تلاش برای تبدیل خروجی جدید به فرمت legacy باعث خطای
// «Converting circular structure to JSON» می‌شد (فاز ۲ پچ ۷۸).
// هر دو پکیج، ignores سراسری خودشان را دارند (.next / out / build /
// next-env.d.ts)؛ ignores اضافهٔ پروژه در آخرین آیتم آمده است.
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

const eslintConfig = [
  ...nextVitals,
  ...nextTs,
  {
    ignores: [
      'backups/**',
      'backups-server/**',
      'dump/**',
      'scripts/**',
      'supabase/**',
    ],
  },
]

export default eslintConfig
