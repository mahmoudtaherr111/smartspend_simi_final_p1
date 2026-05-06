# SmartSpend AI - v2.0.0

## نظرة عامة

SmartSpend AI هو تطبيق ذكي لتتبع المصاريف اليومية باللهجة المصرية. يتيح للمستخدمين تسجيل المصاريف بالصوت أو الكتابة حيث يفهم الذكاء الاصطناعي العامية المصرية. يعرض إحصائيات شهرية وسنوية مع رسوم بيانية تفاعلية. يقدم تحليل مالي ذكي ونصائح بالعامية المصرية. يتيح إدارة فئات المصاريف المخصصة. يوفر تسجيل دخول مزدوج عبر Google OAuth أو حساب محلي. يحتوي على لوحة تحكم للأدمن لإدارة المستخدمين.

## المميزات الرئيسية

### المصادقة (Auth)
- **Google OAuth 2.0**: تسجيل دخول عبر Google
- **Local Auth**: تسجيل دخول محلي برقم التليفون والباسورد
- **JWT Sessions**: جلسات آمنة لمدة 7 أيام
- **Role System**: مستخدم / مشرف / أدمن
- **Plan System**: مجاني / برو

### المصاريف (Expenses)
- تسجيل مصاريف بالصوت أو الكتابة
- دعم العامية المصرية
- فهم تلقائي للفئات (أكل، مواصلات، فواتير، إلخ)
- دعم الدخل والمصروفات
- إحصائيات شهرية وسنوية
- رسوم بيانية تفاعلية

### الذكاء الاصطناعي (AI)
- تحليل مصاريف بالعامية المصرية
- نصائح مالية ذكية
- تحليل شامل للمصاريف الشهرية
- مقارنة بين الشهور
- تبديل نماذج AI (Flash / Pro / Ultra / Gemma)
- 10 طلبات يومية للمستخدمين المجانين
- طلبات غير محدودة للبرو

### لوحة التحكم (Admin Dashboard)
- إحصائيات شاملة
- إدارة المستخدمين (بحث، فلترة، تعديل أدوار وخطط)
- تتبع الجلسات وإلغاؤها
- نظام تذاكر الدعم
- تصدير بيانات (Excel / CSV / JSON)
- طباعة التقارير

### خطط Free / Pro
- **Free**: 10 طلبات AI/يوم، إعلانات، بدون تصدير
- **Pro**: AI غير محدود، بدون إعلانات، تصدير، دعم أولوي، تبديل نماذج

### الإعلانات
- إدارة إعلانات من لوحة الأدمن
- عرض إعلانات للمستخدمين المجانين فقط
- تتبع impressions و clicks

### أكواد الإحالة
- كل مستخدم ليه كود إحالة فريد
- تطبيق كود إحالة عند التسجيل

### SEO
- Meta tags ديناميكية
- Sitemap.xml ديناميكي

## هيكل المشروع

```
smartspend-ai/
├── app/
│   ├── api/                          # Backend API
│   │   ├── auth-router.ts            # Google OAuth authentication
│   │   ├── local-auth-router.ts      # Local phone/password authentication
│   │   ├── local-auth-utils.ts       # Password hashing, JWT, phone validation
│   │   ├── expense-router.ts         # CRUD operations for expenses
│   │   ├── ai-router.ts              # AI parsing & insights with Gemini
│   │   ├── analytics-router.ts       # User analytics & session tracking
│   │   ├── admin-router.ts           # Admin dashboard APIs
│   │   ├── support-router.ts         # Support ticket system
│   │   ├── export-router.ts          # Data export (Excel/CSV/JSON)
│   │   ├── session-router.ts         # Session management
│   │   ├── pro-router.ts             # Pro subscription management
│   │   ├── ads-router.ts             # Advertisement system
│   │   ├── referral-router.ts        # Referral code system
│   │   ├── seo-router.ts             # SEO & sitemap management
│   │   ├── router.ts                 # Main tRPC router combining all
│   │   ├── middleware.ts             # RBAC middleware (public/authed/admin/pro)
│   │   ├── context.ts                # Authentication context (OAuth + Local)
│   │   ├── boot.ts                   # Hono server entry point
│   │   ├── queries/
│   │   │   └── connection.ts         # MySQL database connection
│   │   └── lib/
│   │       └── env.ts                # Environment variables validation
│   ├── db/
│   │   ├── schema.ts                 # Database schema (all tables)
│   │   └── drizzle.config.ts         # Drizzle ORM configuration
│   ├── src/                          # Frontend
│   │   ├── App.tsx                   # Main app with routing
│   │   ├── main.tsx                  # React entry point
│   │   ├── index.css                 # Global styles
│   │   ├── 3d-effects.css            # 3D visual effects
│   │   ├── print.css                 # Print styles for reports
│   │   ├── providers/
│   │   │   └── trpc.ts               # tRPC client setup
│   │   ├── hooks/
│   │   │   ├── useAuth.ts            # Authentication hook
│   │   │   ├── useAdmin.ts           # Admin dashboard hook
│   │   │   ├── usePro.ts             # Pro plan hook
│   │   │   └── useAds.ts             # Ads hook
│   │   ├── components/
│   │   │   ├── Sidebar.tsx           # Collapsible RTL sidebar
│   │   │   ├── ui/                   # shadcn/ui components
│   │   │   ├── ads/
│   │   │   │   └── AdBanner.tsx      # Ad display component
│   │   │   └── seo/
│   │   │       └── SEOMeta.tsx       # Dynamic SEO meta tags
│   │   ├── pages/
│   │   │   ├── Login.tsx             # Login/register page
│   │   │   ├── Home.tsx              # Main dashboard (4 tabs)
│   │   │   ├── Support.tsx           # Support ticket page
│   │   │   ├── Admin.tsx             # Admin dashboard
│   │   │   └── Pro.tsx               # Pro plans page
│   │   └── lib/
│   │       └── utils.ts              # Utility functions
│   ├── package.json                  # Dependencies
│   ├── vite.config.ts                # Vite configuration
│   ├── tsconfig.json                 # TypeScript configuration
│   ├── tailwind.config.js            # Tailwind CSS configuration
│   └── .env.example                  # Environment variables template
└── README.md                         # This file
```

## المكتبات المستخدمة

### Backend
| المكتبة | الإصدار | الوظيفة |
|---------|---------|---------|
| hono | ^4.8.3 | HTTP server framework |
| @trpc/server | ^11.8.1 | Type-safe API router |
| drizzle-orm | ^0.45.1 | ORM for MySQL |
| mysql2 | ^3.14.1 | MySQL driver |
| @google/generative-ai | ^0.24.1 | Gemini AI API |
| bcryptjs | ^3.0.3 | Password hashing |
| jose | ^6.1.3 | JWT handling |
| zod | ^4.3.5 | Schema validation |
| xlsx | ^0.18.5 | Excel export |
| superjson | ^2.2.6 | JSON serialization |
| dotenv | ^17.2.3 | Environment variables |

### Frontend
| المكتبة | الإصدار | الوظيفة |
|---------|---------|---------|
| react | ^19.2.0 | UI framework |
| react-dom | ^19.2.0 | React DOM renderer |
| react-router-dom | ^7.6.1 | Client-side routing |
| @trpc/client | ^11.8.1 | tRPC client |
| @trpc/react-query | ^11.8.1 | tRPC + React Query |
| @tanstack/react-query | ^5.90.16 | Data fetching |
| recharts | ^2.15.4 | Charts & graphs |
| lucide-react | ^0.562.0 | Icons |
| tailwindcss | ^3.4.19 | CSS framework |
| @radix-ui/* | various | UI primitives (shadcn/ui) |
| sonner | ^2.0.7 | Toast notifications |
| react-hook-form | ^7.70.0 | Form handling |
| date-fns | ^4.1.0 | Date formatting |
| react-helmet-async | ^2.0.5 | SEO meta tags |

### Dev Tools
| المكتبة | الإصدار | الوظيفة |
|---------|---------|---------|
| vite | ^7.2.4 | Build tool |
| esbuild | ^0.27.2 | Bundler for backend |
| typescript | ~5.9.3 | Type system |
| drizzle-kit | ^0.31.8 | Database migrations |
| eslint | ^9.39.1 | Linting |
| prettier | ^3.7.4 | Code formatting |
| vitest | ^4.0.16 | Testing |

## جداول قاعدة البيانات

### users (OAuth users)
| العمود | النوع | الوصف |
|--------|-------|-------|
| id | INT | Primary key |
| union_id | VARCHAR | Google ID |
| name | VARCHAR | الاسم |
| email | VARCHAR | البريد الإلكتروني |
| avatar | VARCHAR | صورة البروفايل |
| role | VARCHAR | user/moderator/admin |
| plan | VARCHAR | free/pro |
| referralCode | VARCHAR | كود الإحالة |
| referredBy | INT | من دعاه |
| createdAt | DATETIME | تاريخ الإنشاء |
| lastSignInAt | DATETIME | آخر دخول |

### local_users (Local auth users)
| العمود | النوع | الوصف |
|--------|-------|-------|
| id | INT | Primary key |
| name | VARCHAR | الاسم |
| phone | VARCHAR | رقم التليفون (فريد) |
| password | VARCHAR | الباسورد (مشفر) |
| email | VARCHAR | البريد الإلكتروني |
| role | VARCHAR | user/moderator/admin |
| plan | VARCHAR | free/pro |
| referralCode | VARCHAR | كود الإحالة |
| referredBy | INT | من دعاه |
| createdAt | DATETIME | تاريخ الإنشاء |
| lastSignInAt | DATETIME | آخر دخول |

### expenses
| العمود | النوع | الوصف |
|--------|-------|-------|
| id | INT | Primary key |
| userId | INT | ID المستخدم |
| userType | VARCHAR | oauth/local |
| type | VARCHAR | income/expense |
| amount | DECIMAL | المبلغ |
| category | VARCHAR | الفئة |
| description | TEXT | الوصف |
| rawText | TEXT | النص الأصلي |
| source | VARCHAR | voice/manual |
| date | DATETIME | التاريخ |
| createdAt | DATETIME | تاريخ الإنشاء |

### expense_categories
| العمود | النوع | الوصف |
|--------|-------|-------|
| id | INT | Primary key |
| userId | INT | ID المستخدم |
| userType | VARCHAR | oauth/local |
| name | VARCHAR | اسم الفئة |
| icon | VARCHAR | الأيقونة |
| color | VARCHAR | اللون |
| isDefault | BOOLEAN | افتراضي؟ |
| createdAt | DATETIME | تاريخ الإنشاء |

### monthly_reports
| العمود | النوع | الوصف |
|--------|-------|-------|
| id | INT | Primary key |
| userId | INT | ID المستخدم |
| userType | VARCHAR | oauth/local |
| month | VARCHAR | YYYY-MM |
| totalAmount | DECIMAL | الإجمالي |
| totalIncome | DECIMAL | إجمالي الدخل |
| categoryBreakdown | JSON | تفصيل الفئات |
| topCategories | JSON | أعلى الفئات |
| dailyAverage | DECIMAL | المتوسط اليومي |
| highestDay | VARCHAR | أعلى يوم |
| insights | TEXT | التحليلات |
| aiReport | TEXT | تقرير AI |
| createdAt | DATETIME | تاريخ الإنشاء |

### sessions
| العمود | النوع | الوصف |
|--------|-------|-------|
| id | INT | Primary key |
| userId | INT | ID المستخدم |
| userType | VARCHAR | oauth/local |
| token | VARCHAR | JWT token |
| ipAddress | VARCHAR | IP address |
| userAgent | TEXT | User agent |
| expiresAt | DATETIME | تاريخ الانتهاء |
| createdAt | DATETIME | تاريخ الإنشاء |

### user_analytics
| العمود | النوع | الوصف |
|--------|-------|-------|
| id | INT | Primary key |
| userId | INT | ID المستخدم |
| userType | VARCHAR | oauth/local |
| event | VARCHAR | نوع الحدث |
| metadata | JSON | بيانات إضافية |
| createdAt | DATETIME | تاريخ الإنشاء |

### support_tickets
| العمود | النوع | الوصف |
|--------|-------|-------|
| id | INT | Primary key |
| userId | INT | ID المستخدم |
| userType | VARCHAR | oauth/local |
| subject | VARCHAR | الموضوع |
| message | TEXT | الرسالة |
| status | VARCHAR | open/in_progress/resolved/closed |
| priority | VARCHAR | low/medium/high/urgent |
| assignedTo | INT | معين لـ |
| response | TEXT | الرد |
| respondedAt | DATETIME | تاريخ الرد |
| createdAt | DATETIME | تاريخ الإنشاء |

### discount_codes
| العمود | النوع | الوصف |
|--------|-------|-------|
| id | INT | Primary key |
| code | VARCHAR | الكود |
| type | VARCHAR | referral/promo |
| discountPercent | INT | نسبة الخصم |
| maxUses | INT | الحد الأقصى |
| usedCount | INT | عدد الاستخدامات |
| createdBy | INT | منشئ الكود |
| expiresAt | DATETIME | تاريخ الانتهاء |
| createdAt | DATETIME | تاريخ الإنشاء |

### ai_summaries
| العمود | النوع | الوصف |
|--------|-------|-------|
| id | INT | Primary key |
| userId | INT | ID المستخدم |
| userType | VARCHAR | oauth/local |
| period | VARCHAR | monthly/yearly |
| periodValue | VARCHAR | 2024-01 / 2024 |
| model | VARCHAR | نموذج AI |
| content | TEXT | المحتوى |
| createdAt | DATETIME | تاريخ الإنشاء |

### ads
| العمود | النوع | الوصف |
|--------|-------|-------|
| id | INT | Primary key |
| title | VARCHAR | العنوان |
| content | TEXT | المحتوى |
| imageUrl | VARCHAR | رابط الصورة |
| linkUrl | VARCHAR | رابط التوجيه |
| placement | VARCHAR | sidebar/banner/popup |
| targetPlan | VARCHAR | free/all |
| startDate | DATETIME | تاريخ البدء |
| endDate | DATETIME | تاريخ الانتهاء |
| clicks | INT | عدد النقرات |
| impressions | INT | عدد المشاهدات |
| isActive | BOOLEAN | نشط؟ |
| createdBy | INT | منشئ الإعلان |
| createdAt | DATETIME | تاريخ الإنشاء |

### ad_clicks
| العمود | النوع | الوصف |
|--------|-------|-------|
| id | INT | Primary key |
| adId | INT | ID الإعلان |
| userId | INT | ID المستخدم |
| userType | VARCHAR | oauth/local |
| ipAddress | VARCHAR | IP address |
| createdAt | DATETIME | تاريخ الإنشاء |

### referrals
| العمود | النوع | الوصف |
|--------|-------|-------|
| id | INT | Primary key |
| referrerId | INT | ID الداعي |
| referrerType | VARCHAR | oauth/local |
| referredId | INT | ID المدعو |
| referredType | VARCHAR | oauth/local |
| codeUsed | VARCHAR | الكود المستخدم |
| status | VARCHAR | pending/completed/rewarded |
| rewardGiven | BOOLEAN | تم المكافأة؟ |
| createdAt | DATETIME | تاريخ الإنشاء |

### pro_subscriptions
| العمود | النوع | الوصف |
|--------|-------|-------|
| id | INT | Primary key |
| userId | INT | ID المستخدم |
| userType | VARCHAR | oauth/local |
| plan | VARCHAR | pro_monthly/pro_yearly |
| status | VARCHAR | active/cancelled/expired |
| startDate | DATETIME | تاريخ البدء |
| endDate | DATETIME | تاريخ الانتهاء |
| paymentMethod | VARCHAR | طريقة الدفع |
| transactionId | VARCHAR | رقم العملية |
| createdAt | DATETIME | تاريخ الإنشاء |

### seo_pages
| العمود | النوع | الوصف |
|--------|-------|-------|
| id | INT | Primary key |
| path | VARCHAR | مسار الصفحة |
| title | VARCHAR | العنوان |
| description | TEXT | الوصف |
| keywords | TEXT | الكلمات المفتاحية |
| ogImage | VARCHAR | صورة OG |
| canonicalUrl | VARCHAR | الرابط الأساسي |
| updatedAt | DATETIME | تاريخ التحديث |

## التشغيل

### المتطلبات
- Node.js 20+
- MySQL 8+
- Gemini API Key

### التثبيت
```bash
cd app
npm install
```

### إعداد البيئة
```bash
cp .env.example .env
# عدل متغيرات البيئة في ملف .env
```

### قاعدة البيانات
```bash
npm run db:generate
npm run db:migrate
```

### التشغيل في وضع التطوير
```bash
npm run dev
```

### البناء للإنتاج
```bash
npm run build
npm start
```

## API Endpoints (tRPC)

### Auth (`auth.`)
- `auth.googleUrl` - رابط Google OAuth
- `auth.googleCallback` - معالجة الرد من Google
- `auth.me` - بيانات المستخدم OAuth
- `auth.logout` - تسجيل الخروج

### Local Auth (`localAuth.`)
- `localAuth.register` - تسجيل حساب جديد
- `localAuth.login` - تسجيل الدخول
- `localAuth.me` - بيانات المستخدم المحلي
- `localAuth.logout` - تسجيل الخروج
- `localAuth.listUsers` - قائمة المستخدمين (أدمن)
- `localAuth.getStats` - إحصائيات (أدمن)
- `localAuth.deleteUser` - حذف مستخدم (أدمن)
- `localAuth.updateRole` - تحديث دور (أدمن)

### Expenses (`expense.`)
- `expense.create` - إنشاء مصروف
- `expense.list` - قائمة المصاريف
- `expense.getById` - مصروف محدد
- `expense.update` - تحديث مصروف
- `expense.delete` - حذف مصروف
- `expense.getMonthlyStats` - إحصائيات شهرية
- `expense.getYearlyStats` - إحصائيات سنوية
- `expense.getCategoryList` - قائمة الفئات
- `expense.createCategory` - إنشاء فئة

### AI (`ai.`)
- `ai.parseExpense` - تحليل نص مصري
- `ai.generateMonthlyInsights` - تحليل شهري
- `ai.generateYearlyInsights` - تحليل سنوي
- `ai.compareMonths` - مقارنة شهور

### Analytics (`analytics.`)
- `analytics.trackSession` - تتبع الجلسة
- `analytics.getMyAnalytics` - تحليلاتي
- `analytics.getAllUserStats` - تحليلات كل المستخدمين
- `analytics.getDashboardStats` - إحصائيات لوحة التحكم

### Admin (`admin.`)
- `admin.getDashboardStats` - إحصائيات الأدمن
- `admin.listAllUsers` - قائمة كل المستخدمين
- `admin.updateUserRole` - تحديث دور
- `admin.updateUserPlan` - تحديث خطة
- `admin.deleteUser` - حذف مستخدم
- `admin.getUserSessions` - جلسات مستخدم
- `admin.revokeSession` - إلغاء جلسة
- `admin.getActivityLog` - سجل النشاط

### Support (`support.`)
- `support.create` - إنشاء تذكرة
- `support.listMine` - تذاكري
- `support.getById` - تفاصيل تذكرة
- `support.listAll` - كل التذاكر (مشرف)
- `support.respond` - الرد على تذكرة (مشرف)
- `support.assign` - تعيين تذكرة (أدمن)
- `support.close` - إغلاق تذكرة

### Export (`export.`)
- `export.myExpenses` - تصدير مصاريفي
- `export.allUsers` - تصدير المستخدمين (مشرف)

### Session (`session.`)
- `session.listMine` - جلساتي
- `session.revokeMine` - إلغاء جلستي
- `session.stats` - إحصائيات الجلسات
- `session.listAll` - كل الجلسات (مشرف)
- `session.trackEvent` - تتبع حدث

### Pro (`pro.`)
- `pro.myPlan` - خطتي
- `pro.upgrade` - ترقية لبرو
- `pro.cancel` - إلغاء البرو
- `pro.listSubscriptions` - قائمة الاشتراكات (أدمن)

### Ads (`ads.`)
- `ads.list` - قائمة الإعلانات
- `ads.impression` - تسجيل مشاهدة
- `ads.click` - تسجيل نقرة
- `ads.create` - إنشاء إعلان (أدمن)
- `ads.update` - تحديث إعلان (أدمن)
- `ads.delete` - حذف إعلان (أدمن)
- `ads.stats` - إحصائيات الإعلانات (أدمن)

### Referral (`referral.`)
- `referral.myCode` - كودي
- `referral.applyCode` - تطبيق كود
- `referral.myReferrals` - إحالاتي
- `referral.listAll` - كل الإحالات (أدمن)

### SEO (`seo.`)
- `seo.getPage` - SEO صفحة
- `seo.upsert` - تحديث SEO (أدمن)
- `seo.list` - قائمة الصفحات (أدمن)
- `seo.delete` - حذف صفحة (أدمن)
- `seo.sitemap` - Sitemap.xml

## التراخيص

MIT License
