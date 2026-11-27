# دليل متحف الكتابة: من تسجيل الدخول لحد التعديل

الموقع: https://museum-of-stories-audio.github.io/museum/
الريبو: https://github.com/museum-of-stories-audio/museum

## 1) تسجيل الدخول على GitHub
1. افتح https://github.com/login
2. اكتب إيميل الحساب (moashour311@gmail.com) وكلمة السر.
3. لو طلب كود تحقق جهاز جديد، هيوصلك على الإيميل. اكتبه.

## 2) فتح ملفات الموقع
1. افتح https://github.com/museum-of-stories-audio/museum
2. هتلاقي الملفات: index.html (الصفحة)، style.css (الشكل)، app.js (البرنامج)، config.js (إعدادات الربط)، content.json (المحتوى)، مجلد email-templates (قوالب الإيميل)، مجلد supabase (ملفات قاعدة البيانات).

## 3) تعديل ملف
1. اضغط على اسم الملف (مثلا content.json).
2. اضغط أيقونة القلم (Edit) فوق يمين.
3. عدّل النص.
4. اضغط Commit changes ثم Commit changes تاني في النافذة.
5. استنى دقيقة أو اتنين، الموقع بيتحدث لوحده (GitHub Pages). افتح الموقع واعمل تحديث للصفحة (لو لسه قديم، اقفل التبويب وافتحه تاني).

## 4) إضافة ملف جديد
Add file ثم Create new file، اكتب الاسم والمحتوى، ثم Commit.

## 5) تعديل المحتوى (الحكايات)
المحتوى بيتقرأ من content.json، وبعد المرحلة الرابعة هيتقرأ من مدونة Blogger مباشرة (museumofstories.blogspot.com).

## 6) تعديل قوالب الإيميل
1. افتح مجلد email-templates في الريبو. فيه ملف لكل رسالة (تأكيد، استعادة كلمة السر، رابط دخول، دعوة، تغيير إيميل) وsubjects.txt للعناوين.
2. عدّل الملف هنا للحفظ، وبعدين انسخ المحتوى في Supabase: https://supabase.com/dashboard/project/injjthjpfjevnlrmezsg/auth/templates
3. اختار القالب، الصق المحتوى والعنوان، واضغط Save changes.

## 7) تفعيل صلاحية المدير (أول مرة)
بعد ما تسجل في الموقع بإيميلك، افتح SQL Editor في Supabase وشغّل:
insert into public.admins select id from auth.users where email='moashour311@gmail.com';

## ملاحظات
- أرقام التليفون خاصة: صاحب الحساب والمدير بس يشوفوها.
- مفاتيح السر (كلمة قاعدة البيانات، مفتاح SMTP) مش في الريبو أبدا.
- الموقع ثابت على GitHub Pages، مفيش دومين مخصص.
