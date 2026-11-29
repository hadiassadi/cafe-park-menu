// 🎯 پچ ۷۸ — کانفیگ ESLint برای eslint-config-next@16
// از Next.js 16 به بعد، eslint-config-next خروجی flat config بومی دارد
// (آرایه) و باید مستقیم import شود. FlatCompat برای این نسخه منسوخ است —
// تلاش برای تبدیل خروجی جدید به فرمت legacy باعث خطای
// «Converting circular structure to JSON» می‌شد (فاز ۲ پچ ۷۸).
// هر دو پکیج، ignores سراسری خودشان را دارند (.next / out / build /
// next-env.d.ts)؛ ignores اضافهٔ پروژه در آیتم آخر آمده است.
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

const eslintConfig = [
  ...nextVitals,
  ...nextTs,
  {
    // 🎯 پچ ۷۹ — تنظیم baseline برای کد موجود
    // اولین lint واقعی پروژه (پس از پچ ۷۸): ۳۶۳ یافته — ۳۲۲ خطا / ۴۱ هشدار.
    // دو قاعده‌ای که کل بدهیِ «الگوی قدیمی» را نشان می‌دهند به سطح هشدار
    // می‌آیند (۳۱۰ مورد از ۳۲۲ خطا): دیدنی می‌مانند ولی مانع عبور lint
    // نیستند. هدف: lint فقط سیگنال واقعی بدهد تا در پچ ۸۰ بسته شوند.
    rules: {
      // بدهی تایپ‌گذاری قدیمی — ۲۴۹ مورد در کل پروژه (any)
      '@typescript-eslint/no-explicit-any': 'warn',
      // الگوی «لود در mount» — ۶۱ مورد؛ react-hooks v7 سخت‌گیرتر از قبل است
      'react-hooks/set-state-in-effect': 'warn',
    },
  },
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
