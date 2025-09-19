# راهنمای تست افزونه GSAP Elementor Animations

## مراحل نصب و تست

### 1. نصب افزونه
1. فایل `gsap-elementor-animations.zip` را دانلود کنید
2. به وردپرس خود بروید: `wp-admin`
3. منوی `افزونه‌ها > افزودن افزونه > بارگذاری افزونه`
4. فایل ZIP را انتخاب و نصب کنید
5. افزونه را فعال کنید

### 2. بررسی پیش‌نیازها
- ✅ WordPress 6.0+
- ✅ PHP 7.4+  
- ✅ Elementor (رایگان یا پرو)

### 3. تست انیمیشن‌ها

#### تست پایه
1. صفحه جدیدی با المنتور ایجاد کنید
2. یک widget (مثل Heading) اضافه کنید
3. به تب `Advanced` بروید
4. بخش `GSAP Animations` را پیدا کنید
5. `Enable GSAP Animation` را فعال کنید

#### تست انیمیشن‌های مختلف
**Fade In:**
- Animation Type: Fade In
- Trigger: Scroll
- Duration: 1s
- پیش‌نمایش صفحه و اسکرول کنید

**Slide Up:**
- Animation Type: Slide Up  
- Trigger: Page Load
- Duration: 0.8s
- Delay: 0.2s

**Zoom In with Hover:**
- Animation Type: Zoom In
- Trigger: Hover
- Duration: 0.3s
- Easing: Back Out

#### تست ScrollTrigger
1. یک section طولانی ایجاد کنید
2. چند element مختلف اضافه کنید
3. هر کدام را این‌گونه تنظیم کنید:
   - Enable: Yes
   - Type: Slide Up
   - Trigger: Scroll
   - Start: "top 80%"
   - End: "bottom 20%"

#### تست Custom Timeline
```javascript
// کد نمونه برای Custom Timeline
tl.from(element, {duration: 0.5, opacity: 0, scale: 0.5, rotation: -180})
  .to(element, {duration: 0.3, scale: 1.1})  
  .to(element, {duration: 0.2, scale: 1, rotation: 0});
```

### 4. بررسی عملکرد

#### Desktop
- انیمیشن‌ها روان اجرا می‌شوند
- بدون تاخیر قابل توجه
- ScrollTrigger درست کار می‌کند

#### Mobile  
- انیمیشن‌ها سازگار هستند
- عملکرد قابل قبول
- رسپانسیو هستند

### 5. تست پیشرفته

#### Performance
1. چندین انیمیشن همزمان
2. انیمیشن‌های پیچیده
3. بررسی کنسول برای خطا

#### Compatibility
1. با تم‌های مختلف
2. با افزونه‌های محبوب
3. مرورگرهای مختلف

### 6. مشکلات رایج و راه حل

#### انیمیشن کار نمی‌کند
- بررسی کنسول مرورگر
- غیرفعال کردن سایر افزونه‌ها
- بررسی نسخه المنتور

#### عملکرد کند
- کاهش تعداد انیمیشن‌ها
- افزایش duration
- استفاده از easing ساده‌تر

#### خطاهای JavaScript  
- بررسی لود شدن GSAP
- بررسی conflicts
- بررسی custom code

### 7. گزارش مشکلات

اگر مشکلی پیدا کردید:
1. نسخه وردپرس و المنتور را چک کنید
2. کنسول مرورگر را بررسی کنید
3. با حداقل افزونه‌ها تست کنید
4. اسکرین‌شات از تنظیمات بگیرید

## نتیجه‌گیری

این افزونه باید:
- ✅ بدون خطا نصب شود
- ✅ کنترل‌ها در المنتور نمایش داده شوند  
- ✅ انیمیشن‌ها درست اجرا شوند
- ✅ ScrollTrigger کار کند
- ✅ Custom Timeline پذیرفته شود
- ✅ روی موبایل سازگار باشد

**موفقیت آمیز باشید! 🎉**