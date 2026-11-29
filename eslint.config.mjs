// 🎯 پچ ۷۷ — مهاجرت به ESLint 9 (flat config)
// از Next.js 15 به بعد، eslint-config-next با FlatCompat بارگذاری می‌شود.
// اگر نسخهٔ eslint-config-next شما extend «next/typescript» را نشناخت،
// همان رشته را از آرایه حذف کنید و دوباره npm run lint بگیرید.
import { dirname } from 'path'
import { fileURLToPath } from 'url'
import { FlatCompat } from '@eslint/eslintrc'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const compat = new FlatCompat({ baseDirectory: __dirname })

const eslintConfig = [
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
  {
    // مسیرهای غیرکد — داخل چک lint نمی‌آیند
    ignores: [
      'node_modules/**',
      '.next/**',
      'out/**',
      'build/**',
      'next-env.d.ts',
      'backups/**',
      'backups-server/**',
      'dump/**',
      'scripts/**',
      'supabase/**',
    ],
  },
]

export default eslintConfig
