// provider: 'local' (account on device only) or 'supabase' (real accounts, sync across devices)
// المفتاح العام (publishable) آمن للنشر. الأمان بيجي من سياسات RLS في قاعدة البيانات.
window.WM_CONFIG={provider:'supabase',supabaseUrl:'https://injjthjpfjevnlrmezsg.supabase.co',supabaseAnonKey:'sb_publishable_D-8O_8tb5jj4M01mppyreg_QyCAzd0q'};

// التطبيق للناشر فقط: تسجيل + صفحته + نشر عمل (وللأدمن المراجعة). false يرجّع الشاشات المخفية.
window.PUBLISHER_ONLY=true;
// رابط المدونة. الزائر غير المسجل بيتحوّل ليها. فاضي = يفتح التسجيل. رابط التسجيل المباشر: #/join
window.BLOG_URL='https://museumofstories.blogspot.com';
// لينكات الجروبات (تظهر أيقوناتها في الشريط السفلي لما تتحط، وقبل كده تبقى معطلة)
window.WHATSAPP_URL='https://chat.whatsapp.com/I1VB3XGnd0JIbYiJ6ZrX8R?s=cl&p=a&iam=2';
window.FACEBOOK_URL='https://www.facebook.com/share/19zT3PAZVv/';
// true = الزائر غير المسجل يتحوّل للمدونة تلقائيًا. false = يشوف شاشة الدخول/التسجيل (أأمن لمتصفحات ماسنجر وفيسبوك الداخلية اللي بتشيل #/join).
window.REDIRECT_VISITORS=false;
window.TIKTOK_URL='https://www.tiktok.com/@1millionpray';
