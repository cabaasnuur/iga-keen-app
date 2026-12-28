/* =========================================================
   IGA KEEN V3 — Complete Application Logic
   Vanilla JavaScript + Supabase v2
   ========================================================= */

const SUPABASE_URL = 'https://zywwypqddnvslgqztnep.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_fDRyejheqSBrLQcBe8KpQw_L76yFtp8';

const ADMIN_UID = '85282aac-7813-442f-a51b-6d43e3eccf1e';
const FALLBACK_UUID = '00000000-0000-0000-0000-000000000000'; 

const { createClient } = window.supabase;
const db = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
});

/* =========================================================
   STATE
   ========================================================= */
const state = {
  user: null,
  profile: null,
  driver: null,
  isAdmin: false,
  role: 'customer',
  lang: localStorage.getItem('igakeen_lang') || 'so',
  theme: localStorage.getItem('igakeen_theme') || 'light',
  screen: 'home',
  screenParam: null,
  orders: [],
  orderService: 'taxi',
  signupRole: 'customer',
  unread: 0,
  chatChannel: null,
  notifChannel: null,
  orderChannel: null,
  adminSection: 'overview',
  adminData: {},
  chatOrder: null,
  chatOtherName: '',
  chatMessages: [],
  authMode: 'login',
  recoveryMode: false,
  currentOrder: null,
  locationWatchId: null,
  locationChannel: null,
  orderMap: null,
  driverMarker: null,
  customerMarker: null,
  locationPublishAt: 0
};

/* =========================================================
   TRANSLATIONS
   ========================================================= */
const I18N = {
  so: {
    'auth.tagline': 'Adeeggaaga meel kasta.', 'auth.login': 'Gelid', 'auth.signup': 'Diiwaangelin',
    'auth.email': 'Email', 'auth.password': 'Password', 'auth.forgot': 'Password ma illoowday?',
    'auth.fullName': 'Magaca oo buuxa', 'auth.phone': 'Telefoon', 'auth.iam': 'Macmiil mise Darawal?',
    'role.customer': 'Macmiil', 'role.driver': 'Darawal', 'driver.serviceType': 'Adeegga',
    'driver.vehicle': 'Faahfaahinta gaariga', 'driver.pendingHint': 'Darawallada cusub waxaa ansixiya maamulka ka hor inta aanay dalabyo qaadan.',
    'nav.home': 'Bogga', 'nav.orders': 'Dalabyo', 'nav.community': 'Bulsho', 'nav.notifications': 'Ogeysiis',
    'nav.account': 'Akoon', 'nav.chat': 'Sheeko', 'nav.dashboard': 'Dashboard', 'nav.drivers': 'Darawalo',
    'nav.fees': 'Fees', 'nav.settings': 'Dejinta', 'home.heroTitle': 'Maxaad u baahan tahay?',
    'home.heroSub': 'Dooro adeegga, waxaan ku xiriirinaynaa darawal u dhow.', 'home.services': 'Adeegyada',
    'home.recent': 'Dalabyadaada ugu dambeeyay', 'home.viewAll': 'Dhammaan', 'service.taxi': 'Taxi',
    'service.bajaaj': 'Bajaaj', 'service.delivery': 'Delivery', 'service.safar': 'Safar',
    'service.taxi.desc': 'Safar degdeg ah oo ammaan ah', 'service.bajaaj.desc': 'Safar gaaban oo jaban',
    'service.delivery.desc': 'Dir alaab si ammaan ah', 'service.safar.desc': 'Safar dheer oo la qorsheeyay',
    'common.loading': 'Waa la soo dejinayaa...', 'common.error': 'Khalad ayaa dhacay. Fadlan mar kale isku day.',
    'common.retry': 'Isku day', 'common.cancel': 'Jooji', 'common.save': 'Kaydi', 'common.send': 'Dir',
    'common.close': 'Xir', 'common.confirm': 'Xaqiiji', 'common.reject': 'Diid', 'common.back': 'Dib u noqo',
    'common.empty': 'Wax ma jiraan', 'common.all': 'Dhammaan', 'common.active': 'Firfircoon',
    'common.completed': 'Dhammaaday', 'common.cancelled': 'La joojiyay', 'common.new': 'Cusub',
    'common.online': 'Online', 'common.offline': 'Offline', 'common.approved': 'La ansixiyay',
    'common.pending': 'Sugitaan', 'common.rejected': 'La diiday', 'common.unread': 'Aan la akhrin',
    'common.read': 'La akhriyay', 'order.create': 'Dalab samee', 'order.pickup': 'Goobta qaadista',
    'order.destination': 'Goobta gaadhista', 'order.departure': 'Goobta bixista', 'order.phone': 'Telefoon',
    'order.passengers': 'Tirada rakaabka', 'order.notes': 'Faahfaahin dheeraad ah',
    'order.scheduled': 'Waqtiga safarka', 'order.receiver': 'Qaataha / Xiriirka', 'order.submit': 'Dir dalabka',
    'order.detail': 'Faahfaahinta dalabka', 'order.chat': 'La sheekee darawalka', 'order.accept': 'Aqbal dalabka',
    'order.feePay': 'Fee bixi', 'order.feeRequired': 'Fee loo baahan yahay', 'order.feeSubmitted': 'Fee la gudbiyay — sugitaan maamul',
    'order.feeConfirmed': 'Fee la xaqiijiyay', 'order.noDriver': 'Weli darawal lama xiriirin',
    'order.status': 'Xaaladda', 'order.orderNumber': 'Lambarka dalabka', 'location.current': 'Isticmaal goobta hadda',
    'location.locating': 'Goobta waa la raadinayaa...', 'location.denied': 'Goobta lama helin. Geli cinwaanka gacanta.',
    'location.manual': 'Geli cinwaanka gacanta', 'driver.dashboard': 'Dashboard-ka Darawalka', 'driver.status': 'Xaaladda darawalka',
    'driver.available': 'Dalabyo la heli karo', 'driver.assigned': 'Dalabyada lagu qoondeeyay', 'driver.completed': 'Shaqooyin dhammaaday',
    'driver.feeStatus': 'Xaaladda fee', 'driver.becomeOnline': 'Noqo Online', 'driver.becomeOffline': 'Noqo Offline',
    'driver.pendingMsg': 'Diiwaangelintaada waa la sugayaa. Maamulka ayaa ansixin doona.', 'driver.rejectedMsg': 'Diiwaangelintaada waa la diiday. La xiriir maamulka.',
    'driver.feeModal': 'Gudbi lacagta fee', 'driver.reference': 'Tixraaca lacagta', 'driver.paymentNote': 'Faahfaahin lacag',
    'admin.overview': 'Guudmar', 'admin.orders': 'Dalabyo', 'admin.drivers': 'Darawalo', 'admin.fees': 'Fee Payments',
    'admin.customers': 'Macaamiil', 'admin.community': 'Bulsho', 'admin.notifications': 'Ogeysiis', 'admin.serviceFees': 'Adeeg Fees',
    'admin.settings': 'Dejinta', 'admin.pendingDrivers': 'Darawalo sugitaan', 'admin.pendingFees': 'Fee sugitaan',
    'admin.totalOrders': 'Dalabyo wadarta', 'admin.newOrders': 'Dalabyo cusub', 'admin.activeOrders': 'Dalabyo firfircoon',
    'admin.completedOrders': 'Dalabyo dhammaaday', 'admin.approvedDrivers': 'Darawalo la ansixiyay', 'admin.customersCount': 'Macaamiil',
    'admin.approve': 'Ansixi', 'admin.reject': 'Diid', 'admin.confirmFee': 'Xaqiiji fee', 'admin.rejectFee': 'Diid fee',
    'admin.publishNotice': 'Daabac ogeysiis', 'admin.audience': 'Dadka la gaarsiinayo', 'admin.audienceAll': 'Dhammaan isticmaalayaasha',
    'admin.audienceCustomers': 'Macaamiisha kaliya', 'admin.audienceDrivers': 'Darawallada la ansixiyay',
    'community.newPost': 'Qor wax cusub', 'community.post': 'Daabac', 'community.like': 'Jeclaado', 'community.comment': 'Faallo',
    'community.writeComment': 'Qor faallo...', 'community.noPosts': 'Weli wax post ah ma jiraan.', 'community.tab': 'Bulsho', 'community.chatTab': 'Sheeko', 'community.newPostPlaceholder': 'Maxaad la wadaagaysaa?', 'community.optionalImage': 'Sawir (ikhtiyaari)', 'community.firstComment': 'Qor faalladaada ugu horreysa.', 'community.commentLoadError': 'Faallooyinka lama soo dejin karin. Mar kale isku day.', 'community.heading': 'Bulsho', 'community.description': 'La wadaag fikradahaaga iyo wararkaaga', 'community.emptyTitle': 'Bulsho wali waa madhan', 'community.emptyHint': 'Qor qoraalka ugu horreeya.', 'community.loved': 'Waad jeclaatay', 'community.love': 'Jeclow', 'community.follow': 'Raac', 'community.following': 'Waad raacdaa', 'community.commentLabel': 'Faallo', 'notif.title': 'Ogeysiisyada',
    'notif.markAll': 'Calaamadee dhammaan', 'account.profile': 'Akoonka', 'account.edit': 'Wax ka beddel', 'account.logout': 'Ka bax',
    'account.language': 'Luqadda', 'account.theme': 'Muuqaalka', 'account.light': 'Iftiin', 'account.dark': 'Mugdi', 'account.settingsTitle': 'Dejinta', 'account.settingsDescription': 'Maamul luuqadda iyo dejimaha akoonkaaga.', 'account.chooseLanguage': 'Dooro luuqadda app-ka', 'account.enabled': 'Shidan', 'account.disabled': 'Dansan', 'account.password': 'Password', 'account.changePassword': 'Beddel password-kaaga', 'account.change': 'Beddel', 'account.logoutFull': 'Ka bax akoonka', 'account.editProfile': 'Wax ka beddel profile-ka', 'account.socialLinks': 'Xiriirrada bulshada', 'account.noLinks': 'Weli links laguma darin.', 'account.name': 'Magaca', 'account.phoneLabel': 'Telefoon', 'account.avatar': 'Sawirka profile-ka', 'account.bio': 'Bio', 'account.instagram': 'Instagram', 'account.facebook': 'Facebook', 'account.tiktok': 'TikTok', 'account.youtube': 'YouTube', 'account.website': 'Website', 'account.socialMediaLinks': 'XIRIIRRADA BARAHА BULSHADA', 'account.invalidLinks': 'Links-ku waa inay ku bilaabmaan https:// ama http://', 'account.followers': 'Dadka ku raacsan', 'account.following': 'Dadka aad raacdo', 'account.accountType': 'Akoon',
    'account.saved': 'Waa la kaydiyay', 'profile.bioEmpty': 'Bio lama gelin.', 'profile.bioPrompt': 'Ku dar bio kooban oo dadka kuu sheegaya qofka aad tahay.', 'social.followersTitle': 'Dadka ku raacsan', 'social.followingTitle': 'Dadka aad raacdo', 'social.noFollowers': 'Weli qofna kuma raacsana.', 'social.noFollowing': 'Weli qofna ma raacdid.', 'social.mutual': 'Waad is raacdaan', 'social.followBack': 'Dib u raac', 'social.followingRemove': 'Waad raacdaa · Ka noqo', 'social.openProfile': 'Fur bogga qofkan', 'auth.resetTitle': 'Dib u dejinta password', 'auth.resetSend': 'Dir linkiga',
    'auth.newPassword': 'Password cusub', 'auth.updatePassword': 'Cusboonaysii password', 'auth.checkEmail': 'Hubi emailkaaga si aad u xaqiijiso akoonka.',
    'auth.welcome': 'Ku soo dhawoow', 'error.generic': 'Dalabka lama dhammaystirin. Fadlan mar kale isku day.',
    'error.network': 'Internet connection-ka waa go\'an yahay.', 'error.auth': 'Email ama password khaldan.',
    'error.permission': 'Ma haysato fasax ku filan.', 'offline': 'Internet connection-ka waa go\'an yahay.', 'online': 'Connection-ka waa soo noqday.'
  },
  en: {
    'auth.tagline': 'Your service, anywhere.', 'auth.login': 'Log in', 'auth.signup': 'Sign up',
    'auth.email': 'Email', 'auth.password': 'Password', 'auth.forgot': 'Forgot password?',
    'auth.fullName': 'Full name', 'auth.phone': 'Phone', 'auth.iam': 'Customer or Driver?',
    'role.customer': 'Customer', 'role.driver': 'Driver', 'driver.serviceType': 'Service',
    'driver.vehicle': 'Vehicle description', 'driver.pendingHint': 'New drivers must be approved by admin before receiving orders.',
    'nav.home': 'Home', 'nav.orders': 'Orders', 'nav.community': 'Community', 'nav.notifications': 'Alerts',
    'nav.account': 'Account', 'nav.chat': 'Chat', 'nav.dashboard': 'Dashboard', 'nav.drivers': 'Drivers',
    'nav.fees': 'Fees', 'nav.settings': 'Settings', 'home.heroTitle': 'What do you need?',
    'home.heroSub': 'Choose a service and we will connect you with a nearby driver.', 'home.services': 'Services',
    'home.recent': 'Your recent orders', 'home.viewAll': 'View all', 'service.taxi': 'Taxi',
    'service.bajaaj': 'Bajaaj', 'service.delivery': 'Delivery', 'service.safar': 'Safar',
    'service.taxi.desc': 'Fast and safe rides', 'service.bajaaj.desc': 'Short affordable trips',
    'service.delivery.desc': 'Send packages safely', 'service.safar.desc': 'Long planned journeys',
    'common.loading': 'Loading...', 'common.error': 'Something went wrong. Please try again.',
    'common.retry': 'Retry', 'common.cancel': 'Cancel', 'common.save': 'Save', 'common.send': 'Send',
    'common.close': 'Close', 'common.confirm': 'Confirm', 'common.reject': 'Reject', 'common.back': 'Back',
    'common.empty': 'Nothing here', 'common.all': 'All', 'common.active': 'Active',
    'common.completed': 'Completed', 'common.cancelled': 'Cancelled', 'common.new': 'New',
    'common.online': 'Online', 'common.offline': 'Offline', 'common.approved': 'Approved',
    'common.pending': 'Pending', 'common.rejected': 'Rejected', 'common.unread': 'Unread',
    'common.read': 'Read', 'order.create': 'Create order', 'order.pickup': 'Pickup',
    'order.destination': 'Destination', 'order.departure': 'Departure', 'order.phone': 'Phone',
    'order.passengers': 'Passengers', 'order.notes': 'Notes', 'order.scheduled': 'Scheduled time',
    'order.receiver': 'Receiver / Contact', 'order.submit': 'Send order', 'order.detail': 'Order details',
    'order.chat': 'Chat with driver', 'order.accept': 'Accept order', 'order.feePay': 'Pay fee',
    'order.feeRequired': 'Fee required', 'order.feeSubmitted': 'Fee submitted — awaiting admin',
    'order.feeConfirmed': 'Fee confirmed', 'order.noDriver': 'No driver assigned yet', 'order.status': 'Status',
    'order.orderNumber': 'Order number', 'location.current': 'Use current location', 'location.locating': 'Locating...',
    'location.denied': 'Location unavailable. Enter address manually.', 'location.manual': 'Enter address manually',
    'driver.dashboard': 'Driver Dashboard', 'driver.status': 'Driver status', 'driver.available': 'Available orders',
    'driver.assigned': 'Assigned orders', 'driver.completed': 'Completed jobs', 'driver.feeStatus': 'Fee status',
    'driver.becomeOnline': 'Go online', 'driver.becomeOffline': 'Go offline', 'driver.pendingMsg': 'Your registration is pending admin approval.',
    'driver.rejectedMsg': 'Your registration was rejected. Contact admin.', 'driver.feeModal': 'Submit fee payment',
    'driver.reference': 'Payment reference', 'driver.paymentNote': 'Payment note', 'admin.overview': 'Overview',
    'admin.orders': 'Orders', 'admin.drivers': 'Drivers', 'admin.fees': 'Fee Payments', 'admin.customers': 'Customers',
    'admin.community': 'Community', 'admin.notifications': 'Notifications', 'admin.serviceFees': 'Service Fees',
    'admin.settings': 'Settings', 'admin.pendingDrivers': 'Pending drivers', 'admin.pendingFees': 'Pending fees',
    'admin.totalOrders': 'Total orders', 'admin.newOrders': 'New orders', 'admin.activeOrders': 'Active orders',
    'admin.completedOrders': 'Completed orders', 'admin.approvedDrivers': 'Approved drivers', 'admin.customersCount': 'Customers',
    'admin.approve': 'Approve', 'admin.reject': 'Reject', 'admin.confirmFee': 'Confirm fee', 'admin.rejectFee': 'Reject fee',
    'admin.publishNotice': 'Publish notice', 'admin.audience': 'Audience', 'admin.audienceAll': 'All users',
    'admin.audienceCustomers': 'Customers only', 'admin.audienceDrivers': 'Approved drivers only', 'community.newPost': 'Create post',
    'community.post': 'Post', 'community.like': 'Like', 'community.comment': 'Comment', 'community.writeComment': 'Write a comment...',
    'community.noPosts': 'No posts yet.', 'community.tab': 'Community', 'community.chatTab': 'Chat', 'community.newPostPlaceholder': 'What would you like to share?', 'community.optionalImage': 'Image (optional)', 'community.firstComment': 'Write your first comment.', 'community.commentLoadError': 'Could not load comments. Please try again.', 'community.heading': 'Community', 'community.description': 'Share your thoughts and updates', 'community.emptyTitle': 'The community is empty', 'community.emptyHint': 'Create the first post.', 'community.loved': 'Loved', 'community.love': 'Love', 'community.follow': 'Follow', 'community.following': 'Following', 'community.commentLabel': 'Comment', 'notif.title': 'Notifications', 'notif.markAll': 'Mark all read',
    'account.profile': 'Account', 'account.edit': 'Edit profile', 'account.logout': 'Log out', 'account.language': 'Language',
    'account.theme': 'Theme', 'account.light': 'Light', 'account.dark': 'Dark', 'account.settingsTitle': 'Settings', 'account.settingsDescription': 'Manage your language and account preferences.', 'account.chooseLanguage': 'Choose app language', 'account.enabled': 'On', 'account.disabled': 'Off', 'account.password': 'Password', 'account.changePassword': 'Change your password', 'account.change': 'Change', 'account.logoutFull': 'Log out', 'account.editProfile': 'Edit profile', 'account.socialLinks': 'Social links', 'account.noLinks': 'No social links added yet.', 'account.name': 'Name', 'account.phoneLabel': 'Phone', 'account.avatar': 'Profile photo', 'account.bio': 'Bio', 'account.instagram': 'Instagram', 'account.facebook': 'Facebook', 'account.tiktok': 'TikTok', 'account.youtube': 'YouTube', 'account.website': 'Website', 'account.socialMediaLinks': 'SOCIAL MEDIA LINKS', 'account.invalidLinks': 'Links must start with https:// or http://', 'account.followers': 'Followers', 'account.following': 'Following', 'account.accountType': 'Account', 'account.saved': 'Saved', 'profile.bioEmpty': 'No bio added yet.', 'profile.bioPrompt': 'Add a short bio to tell people about yourself.', 'social.followersTitle': 'Followers', 'social.followingTitle': 'Following', 'social.noFollowers': 'No one follows you yet.', 'social.noFollowing': 'You are not following anyone yet.', 'social.mutual': 'You follow each other', 'social.followBack': 'Follow back', 'social.followingRemove': 'Following · Unfollow', 'social.openProfile': 'Open this profile',
    'auth.resetTitle': 'Reset password', 'auth.resetSend': 'Send reset link', 'auth.newPassword': 'New password',
    'auth.updatePassword': 'Update password', 'auth.checkEmail': 'Check your email to confirm your account.',
    'auth.welcome': 'Welcome', 'error.generic': 'Request could not be completed. Please try again.',
    'error.network': 'You are offline.', 'error.auth': 'Invalid email or password.', 'error.permission': 'You do not have permission.',
    'offline': 'Internet connection lost.', 'online': 'Connection restored.'
  },
  ar: {
    'auth.tagline': 'خدمتك في أي مكان.', 'auth.login': 'تسجيل الدخول', 'auth.signup': 'إنشاء حساب',
    'auth.email': 'البريد الإلكتروني', 'auth.password': 'كلمة المرور', 'auth.forgot': 'نسيت كلمة المرور؟',
    'auth.fullName': 'الاسم الكامل', 'auth.phone': 'الهاتف', 'auth.iam': 'عميل أم سائق؟',
    'role.customer': 'عميل', 'role.driver': 'سائق', 'driver.serviceType': 'الخدمة',
    'driver.vehicle': 'وصف المركبة', 'driver.pendingHint': 'يجب أن يوافق المسؤول على السائقين الجدد قبل استلام الطلبات.',
    'nav.home': 'الرئيسية', 'nav.orders': 'الطلبات', 'nav.community': 'المجتمع', 'nav.notifications': 'الإشعارات',
    'nav.account': 'الحساب', 'nav.chat': 'المحادثة', 'nav.dashboard': 'لوحة التحكم', 'nav.drivers': 'السائقون',
    'nav.fees': 'الرسوم', 'nav.settings': 'الإعدادات', 'home.heroTitle': 'ماذا تحتاج؟',
    'home.heroSub': 'اختر الخدمة وسنصلك بسائق قريب.', 'home.services': 'الخدمات', 'home.recent': 'طلباتك الأخيرة',
    'home.viewAll': 'عرض الكل', 'service.taxi': 'تاكسي', 'service.bajaaj': 'باجاج', 'service.delivery': 'توصيل',
    'service.safar': 'سفر', 'service.taxi.desc': 'رحلات سريعة وآمنة', 'service.bajaaj.desc': 'رحلات قصيرة ميسورة',
    'service.delivery.desc': 'أرسل الطرود بأمان', 'service.safar.desc': 'رحلات طويلة مخططة',
    'common.loading': 'جار التحميل...', 'common.error': 'حدث خطأ. يرجى المحاولة مرة أخرى.', 'common.retry': 'إعادة المحاولة',
    'common.cancel': 'إلغاء', 'common.save': 'حفظ', 'common.send': 'إرسال', 'common.close': 'إغلاق',
    'common.confirm': 'تأكيد', 'common.reject': 'رفض', 'common.back': 'رجوع', 'common.empty': 'لا يوجد شيء',
    'common.all': 'الكل', 'common.active': 'نشط', 'common.completed': 'مكتمل', 'common.cancelled': 'ملغي',
    'common.new': 'جديد', 'common.online': 'متصل', 'common.offline': 'غير متصل', 'common.approved': 'موافق عليه',
    'common.pending': 'قيد الانتظار', 'common.rejected': 'مرفوض', 'common.unread': 'غير مقروء', 'common.read': 'مقروء',
    'order.create': 'إنشاء طلب', 'order.pickup': 'نقطة الالتقاط', 'order.destination': 'الوجهة', 'order.departure': 'نقطة الانطلاق',
    'order.phone': 'الهاتف', 'order.passengers': 'عدد الركاب', 'order.notes': 'ملاحظات', 'order.scheduled': 'وقت الرحلة',
    'order.receiver': 'المستلم / جهة الاتصال', 'order.submit': 'إرسال الطلب', 'order.detail': 'تفاصيل الطلب',
    'order.chat': 'تحدث مع السائق', 'order.accept': 'قبول الطلب', 'order.feePay': 'دفع الرسوم', 'order.feeRequired': 'الرسوم مطلوبة',
    'order.feeSubmitted': 'تم إرسال الرسوم — بانتظار الإدارة', 'order.feeConfirmed': 'تم تأكيد الرسوم',
    'order.noDriver': 'لم يتم تعيين سائق بعد', 'order.status': 'الحالة', 'order.orderNumber': 'رقم الطلب',
    'location.current': 'استخدم الموقع الحالي', 'location.locating': 'جار تحديد الموقع...', 'location.denied': 'الموقع غير متاح. أدخل العنوان يدوياً.',
    'location.manual': 'إدخال العنوان يدوياً', 'driver.dashboard': 'لوحة السائق', 'driver.status': 'حالة السائق',
    'driver.available': 'الطلبات المتاحة', 'driver.assigned': 'الطلبات المعينة', 'driver.completed': 'الأعمال المكتملة',
    'driver.feeStatus': 'حالة الرسوم', 'driver.becomeOnline': 'اتصل', 'driver.becomeOffline': 'قطع الاتصال',
    'driver.pendingMsg': 'تسجيلك بانتظار موافقة الإدارة.', 'driver.rejectedMsg': 'تم رفض تسجيلك. تواصل مع الإدارة.',
    'driver.feeModal': 'إرسال دفع الرسوم', 'driver.reference': 'مرجع الدفع', 'driver.paymentNote': 'ملاحظة الدفع',
    'admin.overview': 'نظرة عامة', 'admin.orders': 'الطلبات', 'admin.drivers': 'السائقون', 'admin.fees': 'مدفوعات الرسوم',
    'admin.customers': 'العملاء', 'admin.community': 'المجتمع', 'admin.notifications': 'الإشعارات', 'admin.serviceFees': 'رسوم الخدمة',
    'admin.settings': 'الإعدادات', 'admin.pendingDrivers': 'سائقون قيد الانتظار', 'admin.pendingFees': 'رسوم قيد الانتظار',
    'admin.totalOrders': 'إجمالي الطلبات', 'admin.newOrders': 'طلبات جديدة', 'admin.activeOrders': 'طلبات نشطة',
    'admin.completedOrders': 'طلبات مكتملة', 'admin.approvedDrivers': 'سائقون موافق عليهم', 'admin.customersCount': 'العملاء',
    'admin.approve': 'موافقة', 'admin.reject': 'رفض', 'admin.confirmFee': 'تأكيد الرسوم', 'admin.rejectFee': 'رفض الرسوم',
    'admin.publishNotice': 'نشر إشعار', 'admin.audience': 'الجمهور', 'admin.audienceAll': 'جميع المستخدمين',
    'admin.audienceCustomers': 'العملاء فقط', 'admin.audienceDrivers': 'السائقون الموافق عليهم فقط',
    'community.newPost': 'إنشاء منشور', 'community.post': 'نشر', 'community.like': 'إعجاب', 'community.comment': 'تعليق',
    'community.writeComment': 'اكتب تعليقاً...', 'community.noPosts': 'لا توجد منشورات بعد.', 'community.tab': 'المجتمع', 'community.chatTab': 'المحادثة', 'community.newPostPlaceholder': 'ماذا تريد أن تشارك؟', 'community.optionalImage': 'صورة (اختياري)', 'community.firstComment': 'اكتب أول تعليق لك.', 'community.commentLoadError': 'تعذر تحميل التعليقات. حاول مرة أخرى.', 'community.heading': 'المجتمع', 'community.description': 'شارك أفكارك وآخر أخبارك', 'community.emptyTitle': 'المجتمع فارغ حالياً', 'community.emptyHint': 'أنشئ أول منشور.', 'community.loved': 'أعجبك', 'community.love': 'إعجاب', 'community.follow': 'متابعة', 'community.following': 'تتابعه', 'community.commentLabel': 'تعليق', 'notif.title': 'الإشعارات',
    'notif.markAll': 'تحديد الكل كمقروء', 'account.profile': 'الحساب', 'account.edit': 'تعديل الملف', 'account.logout': 'تسجيل الخروج',
    'account.language': 'اللغة', 'account.theme': 'المظهر', 'account.light': 'فاتح', 'account.dark': 'داكن', 'account.settingsTitle': 'الإعدادات', 'account.settingsDescription': 'إدارة اللغة وتفضيلات الحساب.', 'account.chooseLanguage': 'اختر لغة التطبيق', 'account.enabled': 'مفعل', 'account.disabled': 'متوقف', 'account.password': 'كلمة المرور', 'account.changePassword': 'تغيير كلمة المرور', 'account.change': 'تغيير', 'account.logoutFull': 'تسجيل الخروج من الحساب', 'account.editProfile': 'تعديل الملف الشخصي', 'account.socialLinks': 'روابط التواصل الاجتماعي', 'account.noLinks': 'لم تتم إضافة روابط بعد.', 'account.name': 'الاسم', 'account.phoneLabel': 'الهاتف', 'account.avatar': 'الصورة الشخصية', 'account.bio': 'نبذة تعريفية', 'account.instagram': 'إنستغرام', 'account.facebook': 'فيسبوك', 'account.tiktok': 'تيك توك', 'account.youtube': 'يوتيوب', 'account.website': 'الموقع الإلكتروني', 'account.socialMediaLinks': 'روابط التواصل الاجتماعي', 'account.invalidLinks': 'يجب أن تبدأ الروابط بـ https:// أو http://', 'account.followers': 'المتابعون', 'account.following': 'المتابَعون', 'account.accountType': 'الحساب', 'account.saved': 'تم الحفظ', 'profile.bioEmpty': 'لم تتم إضافة نبذة بعد.', 'profile.bioPrompt': 'أضف نبذة قصيرة تعرّف الآخرين بك.', 'social.followersTitle': 'المتابعون', 'social.followingTitle': 'الحسابات التي تتابعها', 'social.noFollowers': 'لا يتابعك أحد حتى الآن.', 'social.noFollowing': 'لا تتابع أي شخص حتى الآن.', 'social.mutual': 'يتابع كل منكما الآخر', 'social.followBack': 'متابعة بالمثل', 'social.followingRemove': 'تتابعه · إلغاء المتابعة', 'social.openProfile': 'فتح الملف الشخصي',
    'auth.resetTitle': 'إعادة تعيين كلمة المرور', 'auth.resetSend': 'إرسال الرابط', 'auth.newPassword': 'كلمة مرور جديدة',
    'auth.updatePassword': 'تحديث كلمة المرور', 'auth.checkEmail': 'تحقق من بريدك لتأكيد الحساب.', 'auth.welcome': 'مرحباً',
    'error.generic': 'تعذر إكمال الطلب. يرجى المحاولة مرة أخرى.', 'error.network': 'أنت غير متصل بالإنترنت.',
    'error.auth': 'البريد أو كلمة المرور غير صحيحة.', 'error.permission': 'ليس لديك إذن.', 'offline': 'انقطع الاتصال بالإنترنت.', 'online': 'تمت استعادة الاتصال.'
  }
};

/* =========================================================
   UTILITIES
   ========================================================= */
const $ = (id) => document.getElementById(id);
const t = (key) => (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;

function esc(v) {
  return String(v ?? '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}
function fmtDate(d) {
  if (!d) return '—';
  try { return new Date(d).toLocaleString(state.lang === 'ar' ? 'ar' : state.lang === 'so' ? 'so-SO' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' }); }
  catch { return new Date(d).toLocaleString(); }
}
function fmtMoney(v, c = 'USD') {
  const n = Number(v || 0);
  return `${c === 'USD' ? '$' : ''}${n.toFixed(2)}${c !== 'USD' ? ' ' + c : ''}`;
}
function initials(name) {
  return (name || 'IG').trim().split(/\s+/).slice(0, 2).map(s => s[0]).join('').toUpperCase();
}
function toast(msg, type = '') {
  const el = $('toast');
  el.textContent = msg;
  el.className = `toast show ${type}`;
  clearTimeout(el._tid);
  el._tid = setTimeout(() => { el.className = 'toast'; }, 3400);
}
function friendlyError(err) {
  console.error('[IGA KEEN]', err);
  const m = (err && (err.message || err.error_description || err.details)) || '';
  if (!navigator.onLine) return t('error.network');
  if (/invalid login|invalid credentials|email not confirmed/i.test(m)) return t('error.auth');
  if (/row-level security|permission denied|not authorized|unauthorized|jwt/i.test(m)) return t('error.permission');
  if (/duplicate|unique/i.test(m)) return 'Diiwaangelintan horey ayaa loo isticmaalay.';
  return `${t('error.generic')} (${m})`; 
}
function showLoading(show = true) { $('loadingOverlay').classList.toggle('hidden', !show); }
function setBadge(n) {
  state.unread = n || 0;
  const b = $('notifBadge');
  if (!b) return;
  b.textContent = state.unread > 99 ? '99+' : String(state.unread);
  b.classList.toggle('hidden', !state.unread);
}
function statusPill(status) {
  const map = {
    new: ['new', t('common.new')], contacted: ['warn', 'Contacted'], confirmed: ['active', 'Confirmed'],
    in_progress: ['active', 'In progress'], completed: ['done', t('common.completed')], cancelled: ['cancel', t('common.cancelled')]
  };
  const [cls, label] = map[status] || ['done', status || '—'];
  return `<span class="badge-pill ${cls}">${esc(label)}</span>`;
}
function orderTimeline(o) {
  const steps = [
    ['new', 'Dalab cusub', 'New order'],
    ['contacted', 'La xiriiray', 'Contacted'],
    ['confirmed', 'Darawal aqbalay', 'Driver accepted'],
    ['in_progress', 'Socdaal socda', 'In progress'],
    ['completed', 'La dhammeeyay', 'Completed']
  ];
  if (o.status === 'cancelled') {
    return `<div class="card" style="border-color:var(--danger);margin-top:12px">
      <p class="card-title" style="color:var(--danger)">Dalabkan waa la joojiyay</p>
      <p class="card-sub">Xaaladdii ugu dambaysay: ${fmtDate(o.updated_at || o.created_at)}</p>
    </div>`;
  }
  const current = Math.max(0, steps.findIndex(([key]) => key === o.status));
  return `<div class="card order-progress" style="margin-top:12px">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:14px">
      <p class="card-title" style="margin:0">Socodka dalabka</p>
      <span class="card-sub" style="font-size:11px">LIVE STATUS</span>
    </div>
    <div style="display:grid;gap:0">
      ${steps.map(([key, so, en], index) => {
        const done = index <= current;
        const active = index === current;
        const label = state.lang === 'en' ? en : so;
        return `<div style="display:flex;gap:12px;min-height:46px">
          <div style="width:22px;display:flex;flex-direction:column;align-items:center;flex-shrink:0">
            <span style="width:18px;height:18px;border-radius:50%;display:grid;place-items:center;background:${done ? 'var(--text)' : 'var(--surface-2, #e8e8e8)'};color:${done ? 'var(--bg)' : 'var(--muted)'};font-size:10px;font-weight:800">${done ? '✓' : index + 1}</span>
            ${index < steps.length - 1 ? `<span style="width:2px;flex:1;min-height:24px;background:${index < current ? 'var(--text)' : 'var(--border)'}"></span>` : ''}
          </div>
          <div style="padding:0 0 13px;min-width:0">
            <p style="margin:0;font-size:13px;font-weight:${active ? '800' : '600'};color:${done ? 'var(--text)' : 'var(--muted)'}">${esc(label)} ${active ? '<span class="badge-pill active" style="margin-left:5px">Hadda</span>' : ''}</p>
            ${active ? `<p class="card-sub" style="font-size:11px;margin-top:3px">Cusboonaysiintii ugu dambaysay: ${fmtDate(o.updated_at || o.created_at)}</p>` : ''}
          </div>
        </div>`;
      }).join('')}
    </div>
  </div>`;
}

function serviceInfo(s) {
  const icon = (paths) => '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + paths + '</svg>';
  const map = {
    taxi: [icon('<path d="M5 17h14l1-6-2-5H6l-2 5 1 6Z"/><path d="M4 11h16M7 17v2m10-2v2M7 14h.01M17 14h.01M8 6l1-3h6l1 3"/>'), t('service.taxi'), t('service.taxi.desc')],
    bajaaj: [icon('<path d="M4 15h16l-1-5-3-2H8l-3 2-1 5Z"/><path d="M8 8 7 5h5v3m3 0V5h2l2 3M7 15a2 2 0 1 0 4 0m4 0a2 2 0 1 0 4 0"/>'), t('service.bajaaj'), t('service.bajaaj.desc')],
    delivery: [icon('<path d="M3 7h11v11H3zM14 11h4l3 3v4h-7z"/><path d="M17 11v3h4M7 18a2 2 0 1 0 4 0m5 0a2 2 0 1 0 4 0"/>'), t('service.delivery'), t('service.delivery.desc')],
    safar: [icon('<rect x="5" y="7" width="14" height="14" rx="2"/><path d="M9 7V5a3 3 0 0 1 6 0v2M5 11h14M10 11v2m4-2v2"/>'), t('service.safar'), t('service.safar.desc')]
  };
  return map[s] || ['•', s || '—', ''];
}

/* =========================================================
   THEME / LANGUAGE
   ========================================================= */
function applyTheme() {
  document.documentElement.dataset.theme = state.theme;
  localStorage.setItem('igakeen_theme', state.theme);
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) themeMeta.setAttribute('content', state.theme === 'dark' ? '#08080a' : '#ffffff');
}
function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';

  // Move the switch first, before changing the page-wide theme and triggering repaint.
  const themeSwitch = $('themeSwitch');
  const themeLabel = $('themeStatus');
  if (themeSwitch) {
    themeSwitch.classList.toggle('on', state.theme === 'dark');
    themeSwitch.setAttribute('aria-pressed', String(state.theme === 'dark'));
  }
  if (themeLabel) themeLabel.textContent = state.theme === 'dark' ? t('account.dark') : t('account.light');

  applyTheme();

  if (state.user) {
    db.from('profiles').update({ theme: state.theme }).eq('id', state.user.id)
      .then(({ error }) => { if (error) console.warn('Theme preference was not saved to profile:', error.message); });
  }
}
function applyLanguage() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
  localStorage.setItem('igakeen_lang', state.lang);
  const pill = $('authLangBtn');
  if (pill) pill.textContent = state.lang.toUpperCase();
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.dataset.i18n;
    if (I18N[state.lang][k]) el.textContent = I18N[state.lang][k];
  });
  if (state.user) { render(); if (state.profileListMode === 'followers') openFollowers(); else if (state.profileListMode === 'following') openFollowing(); }
}
function cycleLanguage() {
  const order = ['so', 'en', 'ar'];
  state.lang = order[(order.indexOf(state.lang) + 1) % order.length];
  applyLanguage();
  if (state.user) db.from('profiles').update({ language: state.lang }).eq('id', state.user.id).then(() => {});
}
function setLanguage(lang) {
  state.lang = lang;
  applyLanguage();
  if (state.user) db.from('profiles').update({ language: lang }).eq('id', state.user.id).then(() => {});
}

/* =========================================================
   AUTH UI
   ========================================================= */
function authTab(mode) {
  state.authMode = mode;
  $('tabLogin').classList.toggle('active', mode === 'login');
  $('tabSignup').classList.toggle('active', mode === 'signup');
  $('loginForm').classList.toggle('hidden', mode !== 'login');
  $('signupForm').classList.toggle('hidden', mode !== 'signup');
}
function signupRole() { state.signupRole = 'customer'; }
async function login(e) {
  e.preventDefault();
  showLoading();
  try {
    const { error } = await db.auth.signInWithPassword({
      email: $('loginEmail').value.trim(),
      password: $('loginPassword').value
    });
    if (error) throw error;
    toast(t('auth.welcome'), 'success');
  } catch (err) { toast(friendlyError(err), 'error'); }
  finally { showLoading(false); }
}
async function googleLogin() {
  showLoading();
  try {
    const { error } = await db.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: 'https://cabaasnuur.github.io/iga-keen-app/' }
    });
    if (error) throw error;
  } catch (err) {
    showLoading(false);
    toast(friendlyError(err), 'error');
  }
}

async function signup(e) {
  e.preventDefault();
  showLoading();
  try {
    const payload = {
      email: $('signupEmail').value.trim(),
      password: $('signupPassword').value,
      options: {
        emailRedirectTo: 'https://cabaasnuur.github.io/iga-keen-app/',
        data: {
          full_name: $('signupName').value.trim(),
          phone: $('signupPhone').value.trim(),
          role: 'customer'
        }
      }
    };
    const { data, error } = await db.auth.signUp(payload);
    if (error) throw error;
    if (!data.session) toast(t('auth.checkEmail'), 'success');
    else toast('Akoonka Macmiilka waa la sameeyay.', 'success');
  } catch (err) { toast(friendlyError(err), 'error'); }
  finally { showLoading(false); }
}
function openForgot() {
  openModal(`
    <div class="modal-head"><h3>${t('auth.resetTitle')}</h3><button class="modal-close" onclick="App.closeModal()">×</button></div>
    <form onsubmit="App.sendReset(event)" class="auth-form">
      <label class="field"><span>${t('auth.email')}</span><input type="email" id="resetEmail" required placeholder="name@email.com" /></label>
      <button class="btn btn-primary btn-block" type="submit">${t('auth.resetSend')}</button>
    </form>
  `, 'center');
}
async function sendReset(e) {
  e.preventDefault();
  showLoading();
  try {
    const { error } = await db.auth.resetPasswordForEmail($('resetEmail').value.trim(), {
      redirectTo: window.location.origin + window.location.pathname
    });
    if (error) throw error;
    closeModal();
    toast('Linkiga dib u dejinta waa la diray. Hubi emailkaaga.', 'success');
  } catch (err) { toast(friendlyError(err), 'error'); }
  finally { showLoading(false); }
}
function openUpdatePassword() {
  openModal(`
    <div class="modal-head"><h3>${t('auth.newPassword')}</h3><button class="modal-close" onclick="App.closeModal()">×</button></div>
    <form onsubmit="App.updatePassword(event)" class="auth-form">
      <label class="field"><span>${t('auth.newPassword')}</span><input type="password" id="newPassword" required minlength="6" /></label>
      <button class="btn btn-primary btn-block" type="submit">${t('auth.updatePassword')}</button>
    </form>
  `, 'center');
}
async function updatePassword(e) {
  e.preventDefault();
  showLoading();
  try {
    const { error } = await db.auth.updateUser({ password: $('newPassword').value });
    if (error) throw error;
    closeModal();
    state.recoveryMode = false;
    toast(t('account.saved'), 'success');
  } catch (err) { toast(friendlyError(err), 'error'); }
  finally { showLoading(false); }
}
async function logout() {
  showLoading();
  try {
    await db.auth.signOut();
    location.reload();
  } catch (err) { toast(friendlyError(err), 'error'); showLoading(false); }
}

/* =========================================================
   SESSION / ROLE
   ========================================================= */
async function handleSession(session) {
  if (!session || !session.user || !session.user.id) {
    state.user = null; state.profile = null; state.driver = null; state.isAdmin = false;
    $('authScreen').classList.remove('hidden');
    $('appShell').classList.add('hidden');
    return;
  }
  state.user = session.user;
  try {
    const { data: blocked, error: blockCheckError } = await db.rpc('igakeen_is_account_blocked');
    if (!blockCheckError && blocked === true) {
      db.auth.signOut().catch(err => console.warn('Blocked account sign-out failed:', err));
      toast('Akoontigaan waxaa xannibay maamulka IGA KEEN.', 'error');
      return;
    }
  } catch (blockCheckError) { console.warn('Account restriction check failed:', blockCheckError); }
  $('authScreen').classList.add('hidden');
  $('appShell').classList.remove('hidden');
  await loadProfile();
  await ensureDriverProfile(state.user);
  await checkAdmin();
  await loadDriver();
  state.role = state.isAdmin ? 'admin' : (state.driver?.approval_status === 'approved' ? 'driver' : 'customer');
  buildNav();
  await refreshUnread();
  subscribeNotifications();
  subscribeOrders();
  navigate('home');
}

async function loadProfile() {
  if (!state.user?.id) return;
  const { data, error } = await db.from('profiles').select('*').eq('id', state.user.id).maybeSingle();
  if (error) console.warn('profile load', error);
  if (data) state.profile = data;
  else {
    state.profile = {
      id: state.user.id,
      full_name: state.user.user_metadata?.full_name || state.user.email?.split('@')[0] || 'IG User',
      phone: state.user.user_metadata?.phone || '',
      avatar_url: null,
      role: state.user.user_metadata?.role || 'customer',
      language: state.lang,
      theme: state.theme
    };
    await db.from('profiles').upsert(state.profile).then(() => {});
  }
  if (state.profile.language && I18N[state.profile.language]) {
    state.lang = state.profile.language;
    applyLanguage();
  }
  if (state.profile.theme) { state.theme = state.profile.theme; applyTheme(); }
  const name = state.profile.full_name || 'IG User';
  $('headerGreeting').textContent = `${t('auth.welcome')}, ${name.split(' ')[0]}`;
  $('headerAvatar').innerHTML = state.profile.avatar_url
    ? `<img src="${esc(state.profile.avatar_url)}" alt="">`
    : esc(initials(name));
}
async function ensureDriverProfile(user) {
  if (!user?.id) { state.driver = null; return; }
  const { data, error } = await db.from('drivers').select('*').eq('user_id', user.id).maybeSingle();
  if (error) { console.warn('driver check', error); return; }
  state.driver = data || null;
}
async function checkAdmin() {
  try {
    const { data, error } = await db.rpc('igakeen_is_admin');
    if (error) throw error;
    state.isAdmin = data === true;
  } catch (err) {
    console.warn('Admin RPC unavailable, UI fallback only.', err);
    state.isAdmin = state.user?.id === ADMIN_UID;
  }
}
async function loadDriver() {
  if (!state.user?.id) return;
  const { data } = await db.from('drivers').select('*').eq('user_id', state.user.id).maybeSingle();
  state.driver = data || null;
}

/* =========================================================
   NAVIGATION & RENDER
   ========================================================= */
function buildNav() {
  const nav = $('bottomNav');
  const icons = {
    home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/></svg>',
    orders: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4h8l2 2h2v15H4V6h2z"/><path d="M9 4V2h6v2M8 11h8M8 15h8"/></svg>',
    community: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 20v-1.5a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4V20M9.5 10.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM17 11a3 3 0 1 0 0-6M17 14h1a3 3 0 0 1 3 3v3"/></svg>',
    chat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-6.5A7.5 7.5 0 1 1 20 11.5Z"/><path d="M8 11h8M8 14h5"/></svg>',
    notifications: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4"/></svg>',
    account: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
    drivers: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 16h18l-2-7a2 2 0 0 0-2-1H7a2 2 0 0 0-2 1zM5 16v3h3v-3M16 16v3h3v-3M7 12h10"/></svg>',
    fees: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/></svg>',
    settings: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.8 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.8-1l-1.7.6-1.4-2.4 1.4-1.1a7 7 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.8-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.8 1l1.7-.6 1.4 2.4-1.4 1.1a7 7 0 0 1 0 2Z"/></svg>'
  };
  const items = state.role === 'admin'
    ? [['home', 'home', t('nav.dashboard')], ['admin-orders', 'orders', t('nav.orders')], ['admin-drivers', 'drivers', t('nav.drivers')], ['admin-community', 'community', 'Bulsho'], ['admin-users', 'account', 'Isticmaalayaal']]
    : state.role === 'driver'
      ? [['home', 'home', t('nav.home')], ['orders', 'orders', t('nav.orders')], ['community-hub', 'community', 'Bulsho'], ['notifications', 'notifications', t('nav.notifications')], ['account', 'account', t('nav.account')]]
      : [['home', 'home', t('nav.home')], ['orders', 'orders', t('nav.orders')], ['community-hub', 'community', 'Bulsho'], ['notifications', 'notifications', t('nav.notifications')], ['account', 'account', t('nav.account')]];
  nav.innerHTML = items.map(([id, icon, label]) =>
    `<button class="nav-item ${(state.screen === id || (id === 'community-hub' && state.screen === 'community-hub') || (id === 'chat-list' && ['direct-chat','chat-list','chat'].includes(state.screen))) ? 'active' : ''}" onclick="App.navigate('${id}')" aria-label="${esc(label)}"><span class="nav-ico">${icons[icon]}</span><span class="nav-label">${esc(label)}</span></button>`
  ).join('');
}
function navigate(screen, param = null) {
  if (state.screen === 'order-detail' && screen !== 'order-detail') stopOrderMap();
  state.screen = screen;
  state.screenParam = param;
  $('screen').scrollTop = 0;
  buildNav();
  render();
}
async function render() {
  if (!state.user) return;
  const fn = {
    home: state.role === 'admin' ? renderAdminDashboard : state.role === 'driver' ? renderDriverHome : renderCustomerHome,
    orders: state.role === 'driver' ? renderDriverOrders : renderCustomerOrders,
    community: renderCommunity,
    'community-hub': renderCommunityHub,
    'direct-chat': renderDirectChat,
    notifications: renderNotifications,
    account: renderAccount,
    'driver-home': renderDriverHome,
    'chat-list': renderChatList,
    chat: renderChat,
    'order-detail': renderOrderDetail,
    'create-order': renderCreateOrder,
    'global-shopping': renderGlobalShopping,
    'admin-shopping': renderAdminGlobalShopping,
    'admin-dashboard': renderAdminDashboard,
    'admin-community': renderAdminCommunity,
    'admin-users': renderAdminUsers,
    'admin-notes': renderAdminNotes,
    'admin-orders': renderAdminOrders,
    'admin-drivers': renderAdminDrivers,
    'admin-fees': renderAdminFees,
    'admin-notifications': renderAdminNotifications,
    'admin-settings': renderAdminSettings,
    profile: renderProfileView
  }[state.screen] || renderCustomerHome;
  
  $('screen').innerHTML = `<div class="skeleton" style="height:120px;margin-bottom:12px"></div><div class="skeleton" style="height:220px"></div>`;
  
  try { 
    await fn(state.screenParam); 
  } catch (err) { 
    console.error('RENDER ERROR:', err); 
    $('screen').innerHTML = `
      <div class="empty" style="border: 1px solid var(--danger)">
        <div class="empty-ico">⚠️</div>
        <h4>${t('common.error')}</h4>
        <p style="color:var(--danger); font-size:12px; margin-bottom:14px">${esc(err.message || err.details || 'Unknown error')}</p>
        <button class="btn btn-secondary" onclick="App.navigate('home')">${t('common.back')}</button>
      </div>`; 
  }
}

/* =========================================================
   CUSTOMER HOME
   ========================================================= */
async function renderCustomerHome() {
  const uid = state.user?.id;
  if (!uid) return;
  const { data: orders } = await db.from('orders').select('*').eq('user_id', uid).order('created_at', { ascending: false }).limit(3);
  const { data: notices } = await db.from('app_notices').select('*').eq('is_active', true).order('created_at', { ascending: false }).limit(3);
  const services = ['taxi', 'bajaaj', 'delivery', 'safar'];
  const serviceCards = services.map(s => {
    const info = serviceInfo(s);
    return '<button class="service-card home-service-card home-service-' + s + '" onclick="App.startOrder(\'' + s + '\')"><div class="home-service-top"><div class="service-ico">' + info[0] + '</div><span class="home-service-arrow">↗</span></div><strong>' + esc(info[1]) + '</strong><span>' + esc(info[2]) + '</span><small>Dalbo hadda</small></button>';
  }).join('');
  const noticeHtml = notices?.length ? '<section class="home-notice-card"><div class="home-notice-icon">⌁</div><div class="home-notice-copy"><strong>' + esc(notices[0].title || 'Ogeysiis') + '</strong><p>' + esc(notices[0].body || '') + '</p></div><span class="home-notice-dot"></span></section>' : '';
  $('screen').innerHTML = `
    ${noticeHtml}
    <div class="home-section-heading"><div><span class="home-section-kicker">ADEEGYADA IGA KEEN</span><h3>Dooro adeeggaaga</h3></div><span class="home-section-count">05 <span>adeeg</span></span></div>
    <div class="service-grid home-premium-services">
      ${serviceCards}
      <button class="service-card home-service-card home-service-global" onclick="App.startOrder('global-shopping')"><div class="home-service-top"><div class="service-ico service-ico-global"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><circle cx="10.5" cy="10.5" r="7.5"/><path d="M3 10.5h15M10.5 3a12 12 0 0 1 0 15M10.5 3a12 12 0 0 0 0 15M16 16l2.2 2.2L22 14.5M16.5 21h5"/></svg></div><span class="home-service-arrow">↗</span></div><strong>Suuqyada Caalamiga</strong><span>Link-ga alaabta soo geli; IGA KEEN ayaa kuu soo iibinaya oo kuu keenaya.</span><small>Dalbo alaab</small></button>
    </div>
    <div class="home-section-heading home-recent-heading"><div><span class="home-section-kicker">DALABYADAADA</span><h3>${t('home.recent')}</h3></div><button class="home-view-all" onclick="App.navigate('orders')">${t('home.viewAll')} <span>→</span></button></div>
    <div class="home-recent-list">${orders?.length ? orders.map(orderCard).join('') : emptyBox('🧾', t('common.empty'), 'Dalabkaaga ugu horreeya halkan ayuu ka soo muuqan doonaa.')}</div>
  `;
}
function orderCard(o) {
  return `<div class="card order-card" onclick="App.openOrder('${o.id}')">
    <div class="order-top">
      <span class="order-num">#${esc(o.order_number || o.id.slice(0, 8))}</span>
      ${statusPill(o.status)}
    </div>
    <div class="order-route">
      <div class="route-row"><span class="route-dot"></span><span>${esc(o.pickup_address || '—')}</span></div>
      <div class="route-row"><span class="route-dot dest"></span><span>${esc(o.destination_address || '—')}</span></div>
    </div>
    <div class="order-meta">
      <span class="badge-pill">${esc(serviceInfo(o.service_type)[1])}</span>
      <span class="badge-pill">${fmtDate(o.created_at)}</span>
      ${o.customer_fee ? `<span class="badge-pill">${fmtMoney(o.customer_fee, o.currency)}</span>` : ''}
    </div>
  </div>`;
}
function emptyBox(ico, title, sub) {
  return `<div class="empty"><div class="empty-ico">${ico}</div><h4>${esc(title)}</h4><p>${esc(sub)}</p></div>`;
}

/* =========================================================
   ORDER CREATION
   ========================================================= */
function startOrder(service) {
  if (service === 'global-shopping') { navigate('global-shopping'); return; }
  state.orderService = service;
  navigate('create-order');
}
async function renderGlobalShopping() {
  $('screen').innerHTML = `
    <button class="link-btn" style="text-align:left;padding:0;margin-bottom:12px" onclick="App.navigate('home')">← ${t('common.back')}</button>
    <div class="page-head"><h2>🌍 Suuqyada Caalamiga</h2><p>Link-ga alaabta geli. IGA KEEN ayaa qiimaha iyo keenista kuu hubinaya, kadibna magaalada kuu keenaya.</p></div>
    <form class="card" onsubmit="App.submitGlobalShopping(event)" style="display:grid;gap:14px">
      <label class="field"><span>Link-ga alaabta *</span><input id="globalProductUrl" type="url" required placeholder="https://..." /></label>
      <label class="field"><span>Magaca alaabta (ikhtiyaari)</span><input id="globalProductName" placeholder="Tusaale: telefoon, kabo..." /></label>
      <label class="field"><span>Tirada aad rabto *</span><input id="globalQuantity" type="number" min="1" max="100" value="1" required /></label>
      <label class="field"><span>Magaalada laguu keenayo *</span><input id="globalCity" required placeholder="Tusaale: Goldogob" /></label>
      <label class="field"><span>Telefoonka lagala soo xiriirayo *</span><input id="globalPhone" type="tel" required value="${esc(state.profile?.phone || '')}" placeholder="+252..." /></label>
      <label class="field"><span>Faahfaahin dheeraad ah</span><textarea id="globalNotes" placeholder="Midab, cabbir ama faahfaahin kale..."></textarea></label>
      <p class="card-sub">Dalabka marka hore waa la qiimeynayaa. Wax lacag ah ha bixin ilaa IGA KEEN kuu xaqiijiyo qiimaha alaabta iyo keenista.</p>
      <button class="btn btn-primary btn-block" type="submit">U dir IGA KEEN</button>
    </form>`;
}
async function submitGlobalShopping(e) {
  e.preventDefault();
  if (!state.user?.id) return toast('Fadlan marka hore gal.', 'error');
  const url = $('globalProductUrl').value.trim();
  try { const parsed = new URL(url); if (!['http:', 'https:'].includes(parsed.protocol)) throw new Error('invalid'); }
  catch (err) { return toast('Fadlan geli link sax ah oo http:// ama https:// ah.', 'error'); }
  showLoading();
  try {
    const { error } = await db.from('global_shopping_requests').insert({
      user_id: state.user.id,
      customer_name: state.profile?.full_name || state.user.email || 'Macmiil',
      customer_phone: $('globalPhone').value.trim(),
      product_url: url,
      product_name: $('globalProductName').value.trim() || null,
      quantity: Number($('globalQuantity').value),
      destination_city: $('globalCity').value.trim(),
      notes: $('globalNotes').value.trim() || null
    });
    if (error) throw error;
    hideLoading(); toast('Dalabka waa la diray. IGA KEEN ayaa kula soo xiriiri doona.', 'success'); navigate('home');
  } catch (err) { hideLoading(); toast(err.message || 'Dalabka lama diri karin.', 'error'); }
}
async function renderAdminGlobalShopping() {
  if (!state.isAdmin) { $('screen').innerHTML = '<div class="empty"><h4>Ma haysato fasax</h4></div>'; return; }
  const { data, error } = await db.from('global_shopping_requests').select('*').order('created_at', { ascending: false }).limit(100);
  if (error) throw error;
  const rows = data || [];
  $('screen').innerHTML = '<div class="page-head"><h2>🌍 Dalabyada Suuqyada Caalamiga</h2><p>Dalabyada macaamiisha</p></div>' +
    (rows.length ? rows.map(r => '<article class="card" style="display:grid;gap:8px;margin-bottom:10px"><strong>' + esc(r.product_name || 'Alaab la dalbaday') + ' · ' + esc(r.status) + '</strong><a href="' + esc(r.product_url) + '" target="_blank" rel="noopener noreferrer">Fur link-ga alaabta ↗</a><span class="card-sub">Macmiil: ' + esc(r.customer_name) + ' · ' + esc(r.customer_phone) + '</span><span class="card-sub">Tiro: ' + r.quantity + ' · Magaalo: ' + esc(r.destination_city) + '</span>' + (r.notes ? '<p>' + esc(r.notes) + '</p>' : '') + '<small>' + fmtDate(r.created_at) + '</small></article>').join('') : emptyBox('🌍', 'Weli dalab ma jiro', 'Dalabyada cusub halkan ayay ka soo muuqan doonaan.'));
}
async function renderCreateOrder() {
  const service=state.orderService,[ico,title]=serviceInfo(service);
  const {data:fee}=await db.from('service_fees').select('*').eq('service_type',service).maybeSingle();
  const isSafar=service==='safar',isDelivery=service==='delivery';
  $('screen').innerHTML=`
    <button class="link-btn" style="text-align:left;padding:0;margin-bottom:12px" onclick="App.navigate('home')">← ${t('common.back')}</button>
    <div class="page-head"><h2>${ico} ${esc(title)}</h2><p>${esc(serviceInfo(service)[2])}</p></div>
    <form id="orderForm" class="card iga-order-form" onsubmit="App.submitOrder(event)" style="display:grid;gap:14px">
      <div class="iga-location-head"><strong>Dooro goobaha safarka</strong><span>IGA KEEN MAP</span></div>
      <div class="iga-location-fields">
        <label class="field"><span>🟢 ${isSafar?'Meesha laga baxayo':t('order.pickup')}</span><input id="pickupAddress" required placeholder="Dooro goobta khariidadda" readonly /></label>
        <label class="field"><span>🔴 ${t('order.destination')}</span><input id="destinationAddress" required placeholder="Dooro meesha loo socdo" readonly /></label>
      </div>
      <div class="iga-map-select-tools">
        <button type="button" id="pickPickupBtn" class="btn btn-sm btn-primary" onclick="App.setOrderLocationMode('pickup')">🟢 Goobta qaadista</button>
        <button type="button" id="pickDestinationBtn" class="btn btn-sm btn-secondary" onclick="App.setOrderLocationMode('destination')">🔴 Meesha loo socdo</button>
        <button type="button" class="btn btn-sm btn-secondary" onclick="App.useLocation()">◎ Meeshayga hadda</button>
      </div>
      <div id="orderLocationMap" class="iga-order-location-map"></div>\n      <div class="iga-route-summary"><span class="iga-route-line-sample"></span><span>A ilaa B</span><strong id="orderRouteDistance">Sugaya B</strong></div>
      <p id="orderLocationStatus" class="iga-location-status">Khariidadda ku taabo si aad u doorato goobta qaadista.</p>
      <input type="hidden" id="pickupLat"><input type="hidden" id="pickupLng">
      <input type="hidden" id="destLat"><input type="hidden" id="destLng">
      ${isDelivery?'<label class="field"><span>'+t('order.receiver')+'</span><input id="receiver" placeholder="Magaca iyo telefoonka qaataha"></label>':''}
      <label class="field"><span>${t('order.phone')}</span><input id="orderPhone" type="tel" required value="${esc(state.profile?.phone||'')}" placeholder="+252..."></label>
      ${!isDelivery?'<label class="field"><span>'+t('order.passengers')+'</span><input id="passengers" type="number" min="1" max="20" value="1"></label>':''}
      ${isSafar?'<label class="field"><span>'+t('order.scheduled')+'</span><input id="scheduledAt" type="datetime-local"></label>':''}
      <label class="field"><span>${t('order.notes')}</span><textarea id="orderNotes" placeholder="Faahfaahin dheeraad ah..."></textarea></label>
      ${fee?'<div class="badge-pill" style="align-self:start">'+t('order.feeRequired')+': '+fmtMoney(fee.customer_fee,fee.currency)+'</div>':''}
      <button class="btn btn-primary btn-block" type="submit">${t('order.submit')}</button>
    </form>`;
  initOrderLocationPicker();
}
function setOrderLocationMode(mode){
  state.orderLocationMode=mode;
  const p=$('pickPickupBtn'),d=$('pickDestinationBtn');
  if(p)p.className='btn btn-sm '+(mode==='pickup'?'btn-primary':'btn-secondary');
  if(d)d.className='btn btn-sm '+(mode==='destination'?'btn-primary':'btn-secondary');
  const st=$('orderLocationStatus');
  if(st)st.textContent=mode==='pickup'?'A — Taabo khariidadda si aad u dhigto goobta bilowga.':'B — Taabo khariidadda si aad u dhigto meesha loo socdo.';
}
function initOrderLocationPicker(){
  const host=$('orderLocationMap');
  if(!host||!window.L){const st=$('orderLocationStatus');if(st)st.textContent='Khariidadda lama soo dejin. Dib u fur bogga.';return;}
  if(state.orderPickerMap){state.orderPickerMap.remove();state.orderPickerMap=null;}
  const map=L.map(host,{zoomControl:false}).setView([6.0,47.0],12);
  state.orderPickerMap=map;
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; OpenStreetMap'}).addTo(map);
  L.control.zoom({position:'bottomright'}).addTo(map);
  state.orderPickerMarkers={pickup:null,destination:null};
  state.orderPickerRoute=null;
  const draw=(mode,lat,lng)=>{
    const icon=L.divIcon({
      className:'iga-map-pin-wrap',
      html:'<div class="iga-custom-pin '+(mode==='pickup'?'iga-pin-a':'iga-pin-b')+'"><span>'+(mode==='pickup'?'A':'B')+'</span></div>',
      iconSize:[42,48],iconAnchor:[21,44]
    });
    const old=state.orderPickerMarkers[mode];if(old)map.removeLayer(old);
    state.orderPickerMarkers[mode]=L.marker([lat,lng],{icon,draggable:true,zIndexOffset:mode==='pickup'?500:600})
      .addTo(map).bindTooltip(mode==='pickup'?'A · Bilow':'B · Meesha loo socdo',{direction:'top',offset:[0,-35]});
    state.orderPickerMarkers[mode].on('dragend',e=>{
      const p=e.target.getLatLng();
      setOrderLocation(mode,p.lat,p.lng);
    });
    updateOrderRoute();
  };
  const updateOrderRoute=()=>{
    const a=state.orderPickerMarkers.pickup?.getLatLng();
    const b=state.orderPickerMarkers.destination?.getLatLng();
    if(state.orderPickerRoute){map.removeLayer(state.orderPickerRoute);state.orderPickerRoute=null;}
    if(a&&b){
      state.orderPickerRoute=L.polyline([[a.lat,a.lng],[b.lat,b.lng]],{
        color:'#2878ff',weight:6,opacity:.92,lineCap:'round',lineJoin:'round',
        dashArray:'1 0',className:'iga-blue-route'
      }).addTo(map);
      const bounds=L.latLngBounds(a,b);
      map.fitBounds(bounds.pad(.28),{maxZoom:16});
      const distance=map.distance(a,b)/1000;
      const el=$('orderRouteDistance');
      if(el)el.textContent=distance<1?Math.round(distance*1000)+' m':distance.toFixed(1)+' km';
    }else{
      const el=$('orderRouteDistance');if(el)el.textContent='Sugaya B';
    }
  };
  state.drawOrderLocation=draw;
  state.updateOrderRoute=updateOrderRoute;
  map.on('click',e=>setOrderLocation(state.orderLocationMode||'pickup',e.latlng.lat,e.latlng.lng));
  setTimeout(()=>map.invalidateSize(),180);
  if(navigator.geolocation)navigator.geolocation.getCurrentPosition(pos=>{
    if(state.orderPickerMap!==map)return;
    map.setView([pos.coords.latitude,pos.coords.longitude],15);
    setOrderLocation('pickup',pos.coords.latitude,pos.coords.longitude,true);
  },()=>{}, {enableHighAccuracy:true,timeout:9000,maximumAge:60000});
}
async function setOrderLocation(mode,lat,lng,silent){
  const latEl=$(mode==='pickup'?'pickupLat':'destLat'),lngEl=$(mode==='pickup'?'pickupLng':'destLng');
  if(!latEl||!lngEl)return;
  latEl.value=Number(lat).toFixed(7);lngEl.value=Number(lng).toFixed(7);
  state.drawOrderLocation?.(mode,lat,lng);
  const input=$(mode==='pickup'?'pickupAddress':'destinationAddress');
  const short=Number(lat).toFixed(5)+', '+Number(lng).toFixed(5);
  if(input)input.value=(mode==='pickup'?'Goobta A · ':'Goobta B · ')+short;
  const status=$('orderLocationStatus');
  const a=$('pickupLat')?.value&&$('pickupLng')?.value;
  const b=$('destLat')?.value&&$('destLng')?.value;
  if(status)status.textContent=a&&b?'Labada goobood waa la doortay. Khadka buluugga ah wuxuu isku xirayaa A ilaa B.':(mode==='pickup'?'Goobta A waa la dhigay. Hadda dooro B.':'Goobta B waa la dhigay. Khariidadda ayaa muujinaysa A ilaa B.');
}
function useLocation(){
  const st=$('orderLocationStatus')||$('locStatus');
  if(!navigator.geolocation){if(st)st.textContent=t('location.denied');return;}
  if(st)st.textContent='GPS-kaaga ayaa la raadinayaa...';
  navigator.geolocation.getCurrentPosition(pos=>{
    const {latitude:lat,longitude:lng}=pos.coords;
    setOrderLocation('pickup',lat,lng,true);
    if(state.orderPickerMap)state.orderPickerMap.setView([lat,lng],16);
  },()=>{if(st)st.textContent=t('location.denied');toast(t('location.denied'),'error');},{enableHighAccuracy:true,timeout:15000,maximumAge:10000});
}
async function submitOrder(e) {
  e.preventDefault();
  showLoading();
  try {
    if (!state.user?.id) throw new Error('Fadlan mar kale gal (Login).');
    const service = state.orderService;
    const { data: fee } = await db.from('service_fees').select('*').eq('service_type', service).maybeSingle();
    const receiver = $('receiver')?.value?.trim() || '';
    let notes = $('orderNotes').value.trim();
    if (receiver) notes = `${notes}\nQaataha: ${receiver}`.trim();
    const payload = {
      service_type: service,
      customer_name: state.profile?.full_name || state.user.email,
      customer_phone: $('orderPhone').value.trim(),
      pickup_address: $('pickupAddress').value.trim(),
      destination_address: $('destinationAddress').value.trim(),
      pickup_latitude: $('pickupLat').value ? Number($('pickupLat').value) : null,
      pickup_longitude: $('pickupLng').value ? Number($('pickupLng').value) : null,
      destination_latitude: $('destLat').value ? Number($('destLat').value) : null,
      destination_longitude: $('destLng').value ? Number($('destLng').value) : null,
      notes: notes || null,
      passengers: $('passengers') ? Number($('passengers').value || 1) : null,
      scheduled_at: $('scheduledAt')?.value ? new Date($('scheduledAt').value).toISOString() : null,
      status: 'new',
      user_id: state.user.id,
      driver_id: null,
      customer_fee: fee?.customer_fee ?? 0,
      provider_fee: fee?.provider_fee ?? 0,
      currency: fee?.currency || 'USD'
    };
    const { data, error } = await db.from('orders').insert(payload).select().maybeSingle();
    if (error) throw error;
    toast('Dalabka waa la diray. Waan ku xiriirinaynaa darawal.', 'success');
    if (data) navigate('order-detail', data.id);
    else navigate('orders');
  } catch (err) { toast(friendlyError(err), 'error'); }
  finally { showLoading(false); }
}

/* =========================================================
   CUSTOMER ORDERS
   ========================================================= */
async function renderCustomerOrders() {
  const uid = state.user?.id;
  if (!uid) return;
  const { data, error } = await db.from('orders').select('*').eq('user_id', uid).order('created_at', { ascending: false });
  if (error) throw error;
  state.orders = data || [];
  $('screen').innerHTML = `
    <div class="page-head"><h2>${t('nav.orders')}</h2><p>${t('home.recent')}</p></div>
    <div class="segmented" id="orderFilter">
      <button class="active" onclick="App.filterCustomerOrders('all', this)">${t('common.all')}</button>
      <button onclick="App.filterCustomerOrders('active', this)">${t('common.active')}</button>
      <button onclick="App.filterCustomerOrders('completed', this)">${t('common.completed')}</button>
    </div>
    <div id="ordersList">${state.orders.length ? state.orders.map(orderCard).join('') : emptyBox('🧾', t('common.empty'), 'Ma jiraan dalabyo.')}</div>
  `;
}
async function renderDriverOrders() {
  await loadDriver();
  if (!state.driver) {
    $('screen').innerHTML = `<div class="page-head"><h2>Dalabyada shaqada</h2></div>${emptyBox('🧑‍✈️','Akoon shaqaale lama helin','Fadlan hubi in diiwaangelintaadu ahayd Shaqaale/Darawal.')}`;
    return;
  }
  if (state.driver.approval_status !== 'approved') {
    const msg = state.driver.approval_status === 'suspended' ? 'Maamulka ayaa shaqadaada hakiyay. Ma qaadan kartid dalabyo cusub.' : state.driver.approval_status === 'rejected' ? 'Codsiga shaqaalaha waa la diiday.' : 'Akoonka shaqaalaha wuxuu sugayaa ansixinta maamulka.';
    $('screen').innerHTML = `<div class="page-head"><h2>Dalabyada Shaqada</h2></div><div class="card"><p class="card-title">Xaaladda Akoonka</p><p class="card-sub">⏳ ${esc(msg)}</p></div>`;
    return;
  }
  const { data: available, error: availableError } = await db.from('orders').select('*').eq('status','new').is('driver_id',null).eq('service_type',state.driver.service_type).order('created_at',{ascending:false}).limit(30);
  const { data: assigned, error: assignedError } = await db.from('orders').select('*').eq('driver_id',state.driver.id).in('status',['confirmed','in_progress']).order('created_at',{ascending:false});
  const { data: completed } = await db.from('orders').select('*').eq('driver_id',state.driver.id).eq('status','completed').order('created_at',{ascending:false}).limit(20);
  if (availableError || assignedError) throw availableError || assignedError;
  $('screen').innerHTML = `
    <div class="page-head"><h2>Dalabyada Shaqada</h2><p>${esc(state.driver.service_type)} · ${state.driver.is_online ? 'Online' : 'Offline'}</p></div>
    <div class="section-row"><h3>Dalabyo kuu furan</h3><span class="badge-pill">${available?.length || 0}</span></div>
    ${available?.length ? available.map(orderCard).join('') : emptyBox('🚕','Dalabyo ma jiraan','Marka dalab cusub yimaado, halkan ayuu ka soo muuqan doonaa.')}
    <div class="section-row"><h3>Dalabyada laguu qoondeeyey</h3><span class="badge-pill">${assigned?.length || 0}</span></div>
    ${assigned?.length ? assigned.map(orderCard).join('') : emptyBox('📋','Weli laguma qoondeyn dalab','Dalabyada aad aqbashay halkan ayay ka muuqanayaan.')}
    <div class="section-row"><h3>Dalabyadii dhammaaday</h3></div>
    ${completed?.length ? completed.map(orderCard).join('') : emptyBox('✓','Taariikh ma jirto','Dalabyada aad dhammayso halkan ayay ka muuqan doonaan.')}
  `;
}
function filterCustomerOrders(filter, btn) {
  document.querySelectorAll('#orderFilter button').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const activeStatuses = ['new', 'contacted', 'confirmed', 'in_progress'];
  const list = state.orders.filter(o => filter === 'all' ? true : filter === 'completed' ? ['completed', 'cancelled'].includes(o.status) : activeStatuses.includes(o.status));
  $('ordersList').innerHTML = list.length ? list.map(orderCard).join('') : emptyBox('🧾', t('common.empty'), 'Ma jiraan dalabyo ku habboon.')
}

/* =========================================================
   ORDER DETAIL
   ========================================================= */
async function openOrder(id) { 
  if (!id) return toast('Khalad: Dalabka ID-ga maqan yahay.', 'error');
  navigate('order-detail', id); 
}
function stopOrderMap() {
  if (state.locationWatchId !== null && navigator.geolocation) {
    navigator.geolocation.clearWatch(state.locationWatchId);
    state.locationWatchId = null;
  }
  if (state.locationChannel) { db.removeChannel(state.locationChannel); state.locationChannel = null; }
  if (state.orderMap) { state.orderMap.remove(); state.orderMap = null; }
  state.driverMarker = null;
  state.customerMarker = null;
}
function startOrderMap(order, isDriver) {
  stopOrderMap();
  if (!order?.driver_id || !['confirmed','in_progress'].includes(order.status)) return;
  const host=$('orderLiveMap'),note=$('orderMapNote');
  if(!host||!window.L){if(note)note.textContent='Khariidadda lama soo dejin. Hubi internetka.';return;}
  const hasPickup=order.pickup_latitude!=null&&order.pickup_longitude!=null&&Number.isFinite(Number(order.pickup_latitude))&&Number.isFinite(Number(order.pickup_longitude));
  const hasDestination=order.destination_latitude!=null&&order.destination_longitude!=null&&Number.isFinite(Number(order.destination_latitude))&&Number.isFinite(Number(order.destination_longitude));
  const pickup=hasPickup?[Number(order.pickup_latitude),Number(order.pickup_longitude)]:null;
  const destination=hasDestination?[Number(order.destination_latitude),Number(order.destination_longitude)]:null;
  const fallback=pickup||destination||[6.0,47.0];
  const map=L.map(host,{zoomControl:false,scrollWheelZoom:false}).setView(fallback,14);
  state.orderMap=map;
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
    maxZoom:19,attribution:'&copy; OpenStreetMap contributors'
  }).addTo(map);
  L.control.zoom({position:'bottomright'}).addTo(map);
  const pin=(symbol,kind)=>L.divIcon({className:'iga-map-pin-wrap',html:'<div class="iga-map-pin '+kind+'"><span>'+symbol+'</span></div>',iconSize:[38,46],iconAnchor:[19,42],popupAnchor:[0,-38]});
  const bounds=[];
  if(pickup){L.marker(pickup,{icon:pin('A','pickup')}).addTo(map).bindPopup('<b>Goobta qaadista</b>');bounds.push(pickup);}
  if(destination){L.marker(destination,{icon:pin('B','destination')}).addTo(map).bindPopup('<b>Meesha loo socdo</b>');bounds.push(destination);}
  const routeLayer=L.layerGroup().addTo(map);
  if(pickup&&destination){
    const drawFallback=()=>{if(state.orderMap===map)L.polyline([pickup,destination],{color:'#777780',weight:5,opacity:.78,dashArray:'9 9',lineCap:'round'}).addTo(routeLayer);};
    drawFallback();
    fetch('https://router.project-osrm.org/route/v1/driving/'+pickup[1]+','+pickup[0]+';'+destination[1]+','+destination[0]+'?overview=full&geometries=geojson')
      .then(r=>{if(!r.ok)throw new Error('Route unavailable');return r.json();})
      .then(data=>{
        if(state.orderMap!==map||!data.routes?.[0]?.geometry?.coordinates?.length)return;
        routeLayer.clearLayers();
        const coords=data.routes[0].geometry.coordinates.map(x=>[x[1],x[0]]);
        L.polyline(coords,{color:'#fff',weight:10,opacity:.92,lineCap:'round',lineJoin:'round'}).addTo(routeLayer);
        L.polyline(coords,{color:'#25252c',weight:5,opacity:.95,lineCap:'round',lineJoin:'round'}).addTo(routeLayer);
        map.fitBounds(L.latLngBounds(coords),{padding:[34,34],maxZoom:16});
        if(note)note.textContent='Waddada safarka ayaa khariidadda lagu muujiyay.';
      }).catch(()=>{if(note)note.textContent='Waddada saxda ah lama soo dejin; goobaha A iyo B waa muuqdaan.';});
  }else if(bounds.length)map.fitBounds(L.latLngBounds(bounds),{padding:[35,35],maxZoom:15});
  const setLivePoint=(kind,lat,lng,accuracy)=>{
    if(state.orderMap!==map||!Number.isFinite(Number(lat))||!Number.isFinite(Number(lng)))return;
    const point=[Number(lat),Number(lng)],key=kind==='driver'?'driverMarker':'customerMarker';
    const label=kind==='driver'?'Darawalka':'Macmiilka';
    if(!state[key])state[key]=L.marker(point,{icon:pin(kind==='driver'?'D':'M',kind)}).addTo(map).bindPopup('<b>'+label+'</b>');
    else state[key].setLatLng(point);
    if(!bounds.length)map.setView(point,15);
    if(note)note.textContent=label+' · goobta hadda waa la cusboonaysiiyay'+(accuracy?' · ±'+Math.round(accuracy)+'m':'');
  };
  const loadDriverLocation=async()=>{
    const {data,error}=await db.from('driver_locations').select('latitude,longitude,accuracy_m,updated_at').eq('driver_id',order.driver_id).maybeSingle();
    if(error){if(note)note.textContent='Goobta darawalka hadda lama heli karo.';return;}
    if(data)setLivePoint('driver',data.latitude,data.longitude,data.accuracy_m);
    else if(note)note.textContent='Darawalku weli ma wadaagin goobtiisa.';
  };
  const loadCustomerLocation=async()=>{
    const {data,error}=await db.rpc('igakeen_get_customer_location',{p_order_id:order.id});
    if(error){console.warn('Customer location read failed:',error.message);if(note)note.textContent='Goobta macmiilka lama heli karo.';return;}
    const point=Array.isArray(data)?data[0]:data;
    if(point)setLivePoint('customer',point.latitude,point.longitude,point.accuracy_m);
    else if(note)note.textContent='Macmiilku weli ma wadaagin goobtiisa.';
  };
  if(isDriver){
    loadCustomerLocation();
    if(!navigator.geolocation){if(note)note.textContent='Telefoonkaagu ma taageerayo GPS.';return;}
    if(note)note.textContent='GPS-ka darawalka iyo goobta macmiilka ayaa la sugayaa.';
    state.locationWatchId=navigator.geolocation.watchPosition(async pos=>{
      setLivePoint('driver',pos.coords.latitude,pos.coords.longitude,pos.coords.accuracy);
      const now=Date.now();if(now-state.locationPublishAt<8000)return;state.locationPublishAt=now;
      const {error}=await db.rpc('igakeen_update_driver_location',{p_latitude:pos.coords.latitude,p_longitude:pos.coords.longitude,p_accuracy_m:pos.coords.accuracy||null});
      if(error)console.warn('Driver location update failed:',error.message);
    },err=>{if(note)note.textContent=err.code===1?'Oggolow GPS-ka si macmiilku kuu arko.':'GPS lama helin. Hubi Location-ka telefoonka.';},{enableHighAccuracy:true,maximumAge:5000,timeout:15000});
    state.locationChannel=db.channel('order-locations-'+order.id).on('postgres_changes',{event:'*',schema:'public',table:'customer_locations',filter:'order_id=eq.'+order.id},loadCustomerLocation).subscribe();
  }else{
    loadDriverLocation();
    if(!navigator.geolocation){if(note)note.textContent='Telefoonkaagu ma taageerayo GPS.';return;}
    if(note)note.textContent='Oggolow GPS-ka si darawalku kuu arko.';
    state.locationWatchId=navigator.geolocation.watchPosition(async pos=>{
      setLivePoint('customer',pos.coords.latitude,pos.coords.longitude,pos.coords.accuracy);
      const now=Date.now();if(now-state.locationPublishAt<8000)return;state.locationPublishAt=now;
      const {error}=await db.rpc('igakeen_update_customer_location',{p_order_id:order.id,p_latitude:pos.coords.latitude,p_longitude:pos.coords.longitude,p_accuracy_m:pos.coords.accuracy||null});
      if(error){console.warn('Customer location update failed:',error.message);if(note)note.textContent='GPS-ka lama dirin. Hubi internetka iyo oggolaanshaha.';}
    },err=>{if(note)note.textContent=err.code===1?'Oggolow GPS-ka si darawalku kuu arko.':'GPS lama helin. Hubi Location-ka telefoonka.';},{enableHighAccuracy:true,maximumAge:5000,timeout:15000});
    state.locationChannel=db.channel('order-driver-location-'+order.id).on('postgres_changes',{event:'*',schema:'public',table:'driver_locations',filter:'driver_id=eq.'+order.driver_id},loadDriverLocation).subscribe();
  }
  setTimeout(()=>{if(state.orderMap===map)map.invalidateSize();},220);
}
function watchCustomerOrderAssignment(order) {
  if (!order || order.user_id !== state.user?.id || order.driver_id || !['new','contacted'].includes(order.status)) return;
  if (state.locationChannel) db.removeChannel(state.locationChannel);
  state.locationChannel=db.channel('order-assignment-'+order.id)
    .on('postgres_changes',{event:'UPDATE',schema:'public',table:'orders',filter:'id=eq.'+order.id},async payload=>{
      const updated=payload.new;
      if(updated?.driver_id && ['confirmed','in_progress'].includes(updated.status)
        && state.currentOrder?.id===order.id && !state.currentOrder?.driver_id) {
        await renderOrderDetail(order.id);
      }
    }).subscribe();
}
async function renderOrderDetail(id) {
  if (!id) {
    toast('Dalabka lama helin.', 'error');
    return navigate('orders');
  }
  const { data: o, error } = await db.from('orders').select('*').eq('id', id).maybeSingle();
  if (error || !o) throw error || new Error('Order not found');
  state.currentOrder = o;
  const isDriverAccount = state.role === 'driver' && !!state.driver;
  const isDriver = isDriverAccount && o.driver_id === state.driver.id;
  const canAccept = isDriverAccount && state.driver.approval_status === 'approved' && !o.driver_id && o.status === 'new' && o.service_type === state.driver.service_type;
  const canChat = o.driver_id && (o.user_id === state.user.id || isDriver);
  const feeStatus = o.provider_fee_status || 'unpaid';
  $('screen').innerHTML = `
    <button class="link-btn" style="text-align:left;padding:0;margin-bottom:12px" onclick="App.navigate('${isDriver ? 'orders' : 'orders'}')">← ${t('common.back')}</button>
    <div class="page-head"><h2>${t('order.detail')}</h2><p>#${esc(o.order_number || o.id.slice(0, 8))}</p></div>
    <div class="card">
      <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;margin-bottom:12px">
        <span class="badge-pill">${esc(serviceInfo(o.service_type)[1])}</span>${statusPill(o.status)}
      </div>
      <div class="order-route">
        <div class="route-row"><span class="route-dot"></span><span>${esc(o.pickup_address || '—')}</span></div>
        <div class="route-row"><span class="route-dot dest"></span><span>${esc(o.destination_address || '—')}</span></div>
      </div>
      ${o.notes ? `<p class="card-sub" style="margin-top:12px">📝 ${esc(o.notes)}</p>` : ''}
      <p class="card-sub" style="margin-top:8px">📞 ${esc(o.customer_phone || '—')}</p>
      <p class="card-sub">🕒 ${fmtDate(o.created_at)}</p>
      ${o.scheduled_at ? `<p class="card-sub">📅 ${fmtDate(o.scheduled_at)}</p>` : ''}
    </div>
    ${orderTimeline(o)}
    ${o.driver_id && ['confirmed','in_progress'].includes(o.status) ? `<div class="card" style="margin-top:12px"><p class="card-title">Live Map · Goobta darawalka</p><div id="orderLiveMap" class="live-map"></div><p id="orderMapNote" class="card-sub" style="margin-top:9px">Khariidadda waa la diyaarinayaa...</p></div>` : ''}
    ${canAccept ? `<button class="btn btn-primary btn-block btn-sm" style="margin-top:12px" onclick="App.acceptOrder('${o.id}')">${t('order.accept')}</button>` : ''}
    ${isDriver && o.status === 'confirmed' ? `<button class="btn btn-primary btn-block btn-sm" style="margin-top:12px" onclick="App.updateDriverOrderStatus('${o.id}','in_progress')">Bilow shaqada</button>` : ''}
    ${isDriver && o.status === 'in_progress' ? `<button class="btn btn-primary btn-block btn-sm" style="margin-top:12px" onclick="App.updateDriverOrderStatus('${o.id}','completed')">Shaqada dhammee</button>` : ''}
    ${isDriver && o.status === 'completed' ? `<div class="card" style="margin-top:12px"><p class="card-title">${t('driver.feeStatus')}</p><p class="card-sub">${feeStatus === 'confirmed' ? '✅ ' + t('order.feeConfirmed') : feeStatus === 'submitted' ? '⏳ Fee-ga waa la gudbiyay, Admin ayaa xaqiijinaya.' : 'Shaqadu way dhammaatay. Hadda bixi fee-ga: ' + fmtMoney(o.provider_fee, o.currency)}</p>${feeStatus !== 'confirmed' && feeStatus !== 'submitted' ? `<button class="btn btn-secondary btn-block btn-sm" style="margin-top:12px" onclick="App.openFeeModal('${o.id}')">${t('order.feePay')}</button>` : ''}</div>` : ''}
    ${o.driver_id ? `<div class="card"><p class="card-title">Darawalka</p><p class="card-sub">✅ La xiriir: ${esc(o.driver_id.slice(0, 8))}…</p></div>` : `<div class="card"><p class="card-sub">${t('order.noDriver')}</p></div>`}
    ${canChat ? `<button class="btn btn-primary btn-block" style="margin-top:14px" onclick="App.openChat('${o.id}')">💬 ${t('order.chat')}</button>` : ''}
  `;
  if (o.driver_id && ['confirmed','in_progress'].includes(o.status)) startOrderMap(o, !!isDriver);
  else { stopOrderMap(); if (!isDriverAccount) watchCustomerOrderAssignment(o); }
}

/* =========================================================
   DRIVER DASHBOARD
   ========================================================= */
async function renderDriverHome() {
  await loadDriver();
  const approved = state.driver?.approval_status === 'approved';
  const online = !!state.driver?.is_online;
  let available = [], assigned = [], completed = [];
  if (approved) {
    const { data: av } = await db.from('orders').select('*').eq('status', 'new').is('driver_id', null).eq('service_type', state.driver.service_type).order('created_at', { ascending: false }).limit(10);
    available = av || [];
    const { data: asg } = await db.from('orders').select('*').eq('driver_id', state.driver.id).in('status', ['confirmed', 'in_progress']).order('created_at', { ascending: false });
    assigned = asg || [];
    const { data: cmp } = await db.from('orders').select('*').eq('driver_id', state.driver.id).eq('status', 'completed').order('created_at', { ascending: false }).limit(10);
    completed = cmp || [];
  }
  $('screen').innerHTML = `
    <div class="page-head"><h2>${t('driver.dashboard')}</h2><p>${esc(state.profile?.full_name || '')}</p></div>
    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px">
        <div><p class="card-title">${t('driver.status')}</p><p class="card-sub">${approved ? (online ? '🟢 ' + t('common.online') : '⚫ ' + t('common.offline')) : (state.driver?.approval_status === 'suspended' ? '⛔ Shaqada waa lagaa hakiyay.' : state.driver?.approval_status === 'rejected' ? '🔴 ' + t('driver.rejectedMsg') : '🟡 ' + t('driver.pendingMsg'))}</p></div>
        ${approved ? `<button class="btn btn-sm ${online ? 'btn-secondary' : 'btn-primary'}" onclick="App.toggleOnline()">${online ? t('driver.becomeOffline') : t('driver.becomeOnline')}</button>` : ''}
      </div>
    </div>
    ${!approved ? `<div class="card" style="margin-top:12px"><p class="card-sub">${state.driver?.approval_status === 'rejected' ? t('driver.rejectedMsg') : t('driver.pendingMsg')}</p></div>` : `
      <div class="stat-grid" style="margin-top:12px">
        <div class="stat-card"><span>${t('driver.assigned')}</span><strong>${assigned.length}</strong></div>
        <div class="stat-card"><span>${t('driver.completed')}</span><strong>${completed.length}</strong></div>
      </div>
      <div class="section-row"><h3>${t('driver.available')}</h3></div>
      ${available.length ? available.map(orderCard).join('') : emptyBox('🚕', t('common.empty'), 'Weli dalabyo la heli karo ma jiraan.')}
      <div class="section-row"><h3>${t('driver.assigned')}</h3></div>
      ${assigned.length ? assigned.map(orderCard).join('') : emptyBox('📋', t('common.empty'), 'Ma jiraan dalabyo lagu qoondeeyay.')}
    `}
  `;
}
async function toggleOnline() {
  if (!state.driver) return;
  showLoading();
  try {
    const next = !state.driver.is_online;
    try {
      const { error } = await db.rpc('igakeen_set_driver_online', { p_online: next });
      if (error) throw error;
    } catch {
      const { error } = await db.from('drivers').update({ is_online: next }).eq('id', state.driver.id);
      if (error) throw error;
    }
    state.driver.is_online = next;
    toast(next ? t('common.online') : t('common.offline'), 'success');
    renderDriverHome();
  } catch (err) { toast(friendlyError(err), 'error'); }
  finally { showLoading(false); }
}
async function acceptOrder(orderId) {
  if (!orderId) return;
  showLoading();
  try {
    const { error } = await db.rpc('igakeen_accept_order', { p_order_id: orderId });
    if (error) throw error;
    toast('Dalabka waa la aqbalay.', 'success');
    navigate('order-detail', orderId);
  } catch (err) {
    console.error(err);
    toast('Dalabka lama aqbalin. Hubi xaaladda dalabka iyo akoonka darawalka.', 'error');
  } finally { showLoading(false); }
}

async function updateDriverOrderStatus(orderId, nextStatus) {
  if (!orderId || !['in_progress','completed'].includes(nextStatus)) return;
  showLoading();
  try {
    const { error } = await db.rpc('igakeen_driver_update_order_status', { p_order_id: orderId, p_status: nextStatus });
    if (error) throw error;
    toast(nextStatus === 'completed' ? 'Shaqada waa la dhammeeyay. Hadda fee-ga bixi.' : 'Shaqada waa la bilaabay.', 'success');
    await renderOrderDetail(orderId);
  } catch (err) { console.error(err); toast(friendlyError(err), 'error'); }
  finally { showLoading(false); }
}
/* =========================================================
   FEE PAYMENT
   ========================================================= */
function openFeeModal(orderId) {
  if (!orderId) return toast('Dalab khaldan.', 'error');
  const o = state.currentOrder;
  if (!state.driver || o?.driver_id !== state.driver.id || o?.status !== 'completed') return toast('Fee-ga waxaa la bixiyaa kaliya marka shaqadu dhammaato.', 'error');
  openModal(`
    <div class="modal-head"><h3>${t('driver.feeModal')}</h3><button class="modal-close" onclick="App.closeModal()">×</button></div>
    <div class="card" style="background:var(--bg);box-shadow:none;margin-bottom:14px">
      <p class="card-sub">Shaqadu way dhammaatay. Fee-ga hadda bixi: <strong>${fmtMoney(o?.provider_fee, o?.currency)}</strong></p>
    </div>
    <form onsubmit="App.submitFee(event, '${orderId}')" class="auth-form">
      <label class="field"><span>${t('driver.reference')}</span><input id="feeRef" required placeholder="Tusaale: EVC-123456" /></label>
      <label class="field"><span>${t('driver.paymentNote')}</span><textarea id="feeNote" placeholder="Faahfaahin lacagta..."></textarea></label>
      <button class="btn btn-primary btn-block" type="submit">${t('order.feePay')}</button>
    </form>
  `);
}
async function submitFee(e, orderId) {
  e.preventDefault();
  if (!orderId) return toast('Dalab khaldan.', 'error');
  showLoading();
  try {
    if (!state.driver) throw new Error('Driver profile missing');
    const o = state.currentOrder;
    const { error } = await db.from('driver_fee_payments').insert({
      order_id: orderId,
      driver_id: state.driver.id,
      submitted_by: state.user.id,
      amount: Number(o?.provider_fee || 0),
      currency: o?.currency || 'USD',
      payment_reference: $('feeRef').value.trim(),
      payment_note: $('feeNote').value.trim(),
      status: 'pending'
    });
    if (error) throw error;
    closeModal();
    toast(t('order.feeSubmitted'), 'success');
    navigate('order-detail', orderId);
  } catch (err) { toast(friendlyError(err), 'error'); }
  finally { showLoading(false); }
}

/* =========================================================
   CHAT
   ========================================================= */
async function renderChatList() {
  const { data: messages, error } = await db.from('direct_messages').select('sender_id,recipient_id,body,created_at,read_at').or(`sender_id.eq.${state.user.id},recipient_id.eq.${state.user.id}`).order('created_at',{ascending:false}).limit(250);
  if(error) throw error;
  const latest=new Map();
  (messages||[]).forEach(m=>{const id=m.sender_id===state.user.id?m.recipient_id:m.sender_id;if(!latest.has(id))latest.set(id,m);});
  const ids=[...latest.keys()];
  let people=[];
  if(ids.length){const {data,error:pe}=await db.rpc('igakeen_get_public_profiles',{p_user_ids:ids});if(pe)throw pe;people=data||[];}
  const byId=new Map(people.map(p=>[p.id,p]));
  let orders=[];
  if(state.role==='driver'&&state.driver){const {data}=await db.from('orders').select('*').eq('driver_id',state.driver.id).in('status',['confirmed','in_progress','completed']).order('updated_at',{ascending:false});orders=data||[];}
  else if(state.role!=='admin'){const {data}=await db.from('orders').select('*').eq('user_id',state.user.id).not('driver_id','is',null).order('updated_at',{ascending:false});orders=data||[];}
  $('screen').innerHTML=`
    <div class="page-head"><h2>Chat</h2><p>Dadkii aad hore ula sheekaysatay</p></div>
    ${ids.length?[...latest.entries()].map(([id,m])=>{const p=byId.get(id)||{};return `<div class="card dm-list-card" onclick="App.openDirectChat('${id}')"><div class="post-head"><div class="post-avatar">${p.avatar_url?'<img src="'+esc(p.avatar_url)+'" alt="">':esc(initials(p.full_name||'User'))}</div><div class="post-meta"><strong>${esc(p.full_name||'IGAKEEN User')}</strong><span>${esc(m.body||'Fariin')}</span></div>${m.recipient_id===state.user.id&&!m.read_at?'<span class="badge-pill new">Cusub</span>':''}</div></div>`;}).join(''):emptyBox('💬','Weli chat ma jiro','Bulshada ka dooro qof aad fariin u dirto.')}
    ${orders.length?'<div class="section-row"><h3>Sheekooyinka dalabyada</h3></div>'+orders.map(o=>`<div class="card order-card" onclick="App.openChat('${o.id}')"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><div><p class="card-title">#${esc(o.order_number||o.id.slice(0,8))}</p><p class="card-sub">${esc(o.pickup_address||'')} → ${esc(o.destination_address||'')}</p></div>${statusPill(o.status)}</div></div>`).join(''):''}
  `;
}
async function openDirectChat(otherUserId){
  if(!otherUserId||otherUserId===state.user?.id)return;
  state.directChatReturn={screen:state.screen,param:state.screenParam,tab:state.communityTab};
  const {data,error}=await db.rpc('igakeen_get_public_profiles',{p_user_ids:[otherUserId]});
  if(error){console.error('Profile lookup for direct chat failed:',error);return toast(friendlyError(error),'error');}
  const person=data?.find(p=>p.id===otherUserId);
  if(!person)return toast('Akoonka qofka lama helin.','error');
  state.directChatUser=person;
  navigate('direct-chat',otherUserId);
}
function closeDirectChat(){
  if(state.directChatChannel){db.removeChannel(state.directChatChannel);state.directChatChannel=null;}
  const back=state.directChatReturn||{screen:'community-hub',tab:'chat'};
  state.directChatUser=null;
  if(back.screen==='profile'&&back.param){navigate('profile',back.param);return;}
  state.communityTab='chat';
  navigate('community-hub');
}
async function renderDirectChat(otherUserId){
  const other=state.directChatUser;
  if(!other||other.id!==otherUserId)return navigate('community-hub');
  $('screen').innerHTML='<div class="chat-screen direct-chat-screen"><div class="chat-head"><button class="icon-btn" type="button" onclick="App.closeDirectChat()" aria-label="Dib u noqo">←</button><div class="post-avatar">'+(other.avatar_url?'<img src="'+esc(other.avatar_url)+'" alt="">':esc(initials(other.full_name)))+'</div><div class="direct-chat-person"><p class="card-title">'+esc(other.full_name||'IGAKEEN User')+'</p><p class="card-sub">Chat gaar ah</p></div><span class="direct-chat-status">●</span></div><div class="chat-body" id="directChatBody"><div class="empty">Fariimaha waa la soo dejinayaa...</div></div><form class="chat-input-row" id="directChatForm" onsubmit="App.sendDirectMessage(event,\''+otherUserId+'\')"><textarea id="directChatInput" rows="1" placeholder="Qor fariin..." required maxlength="2000"></textarea><button class="send-btn" type="submit" aria-label="Dir fariinta">➤</button></form></div>';
  state.directMessages=[];
  if(state.directChatChannel)db.removeChannel(state.directChatChannel);
  state.directChatChannel=db.channel('direct-chat-'+[state.user.id,otherUserId].sort().join('-'))
    .on('postgres_changes',{event:'INSERT',schema:'public',table:'direct_messages'},payload=>{
      const m=payload.new;
      if(!((m.sender_id===state.user.id&&m.recipient_id===otherUserId)||(m.sender_id===otherUserId&&m.recipient_id===state.user.id))||state.screen!=='direct-chat')return;
      if(!state.directMessages.some(x=>x.id===m.id))state.directMessages.push(m);
      renderDirectChatMessages();
      if(m.recipient_id===state.user.id)db.from('direct_messages').update({read_at:new Date().toISOString()}).eq('id',m.id);
    })
    .subscribe((status,err)=>{
      if(status==='CHANNEL_ERROR'||status==='TIMED_OUT')console.error('Direct chat realtime connection failed:',err);
    });
  const {data,error}=await db.from('direct_messages').select('*')
    .or('and(sender_id.eq.'+state.user.id+',recipient_id.eq.'+otherUserId+'),and(sender_id.eq.'+otherUserId+',recipient_id.eq.'+state.user.id+')')
    .order('created_at',{ascending:true}).limit(300);
  if(error){console.error('Direct message load failed:',error);toast(friendlyError(error),'error');}
  else state.directMessages=data||[];
  if(state.screen!=='direct-chat')return;
  renderDirectChatMessages();
  const {error:readError}=await db.from('direct_messages').update({read_at:new Date().toISOString()})
    .eq('sender_id',otherUserId).eq('recipient_id',state.user.id).is('read_at',null);
  if(readError)console.warn('Direct chat read receipt failed:',readError.message);
}
function renderDirectChatMessages(){
  const body=$('directChatBody');if(!body)return;
  body.innerHTML=state.directMessages?.length?state.directMessages.map(m=>'<div class="msg '+(m.sender_id===state.user.id?'me':'them')+'">'+esc(m.body)+'<span class="msg-time">'+fmtDate(m.created_at)+(m.sender_id===state.user.id?(m.read_at?' · ✓✓':' · ✓'):'')+'</span></div>').join(''):'<div class="empty" style="border:0"><div class="empty-ico">💬</div><h4>Wada sheekaysi cusub</h4><p>U dir fariintaada koowaad.</p></div>';
  body.scrollTop=body.scrollHeight;
}
async function sendDirectMessage(e,otherUserId){
  e.preventDefault();
  const input=$('directChatInput'),body=input?.value.trim();
  if(!body||!otherUserId||!state.user?.id)return;
  const button=$('directChatForm')?.querySelector('button[type="submit"]');
  if(button)button.disabled=true;
  const {data,error}=await db.from('direct_messages').insert({sender_id:state.user.id,recipient_id:otherUserId,body}).select().single();
  if(error){toast(friendlyError(error),'error');if(button)button.disabled=false;return;}
  if(!state.directMessages.some(m=>m.id===data.id))state.directMessages.push(data);
  input.value='';renderDirectChatMessages();if(button)button.disabled=false;input.focus();
}
async function openChat(orderId) {
  if (!orderId) return toast('Sheekadan lama helin.', 'error');
  const { data: o, error } = await db.from('orders').select('*').eq('id', orderId).maybeSingle();
  if (error || !o) return toast(friendlyError(error), 'error');
  const isCustomer = o.user_id === state.user.id;
  const isDriver = state.driver && o.driver_id === state.driver.id;
  if (!isCustomer && !isDriver) return toast(t('error.permission'), 'error');
  if (!o.driver_id) return toast(t('order.noDriver'), 'error');
  state.chatOrder = o;
  state.chatOtherName = 'Darawalka';
  if (isCustomer) {
    const { data: driverInfo } = await db.from('drivers').select('full_name').eq('id', o.driver_id).maybeSingle();
    state.chatOtherName = driverInfo?.full_name || 'Darawalka';
  } else {
    state.chatOtherName = o.customer_name || 'Macmiil';
  }
  state.chatMessages = [];
  navigate('chat', orderId);
  await fetchChatMessages(orderId);
  subscribeChat(orderId);
}
async function fetchChatMessages(orderId) {
  if (!orderId) return;
  const { data, error } = await db.from('order_messages').select('*').eq('order_id', orderId).order('created_at', { ascending: true });
  if (error) { console.error(error); return; }
  state.chatMessages = data || [];
  renderChatMessages();
  await db.from('order_messages').update({ read_at: new Date().toISOString() }).eq('order_id', orderId).eq('recipient_id', state.user.id).is('read_at', null);
}
async function renderChat(orderId) {
  if (!orderId) {
    toast('Sheekadan lama helin.', 'error');
    return navigate('chat-list');
  }
  const o = state.chatOrder || (await db.from('orders').select('*').eq('id', orderId).maybeSingle()).data;
  if (!o) throw new Error('Order missing');
  const otherName = state.chatOtherName || (o.user_id === state.user.id ? 'Darawalka' : (o.customer_name || 'Macmiil'));
  $('screen').innerHTML = `
    <div class="chat-screen">
      <div class="chat-head">
        <button class="icon-btn" onclick="App.leaveChat()">←</button>
        <div><p class="card-title">${esc(otherName)}</p><p class="card-sub">#${esc(o.order_number || o.id.slice(0, 8))}</p></div>
      </div>
      <div class="chat-body" id="chatBody"></div>
      <form class="chat-input-row" onsubmit="App.sendMessage(event, '${orderId}')">
        <textarea id="chatInput" rows="1" placeholder="Qor fariin..." required></textarea>
        <button class="send-btn" type="submit">➤</button>
      </form>
    </div>
  `;
  renderChatMessages();
}
function renderChatMessages() {
  const body = $('chatBody');
  if (!body) return;
  body.innerHTML = state.chatMessages.length ? state.chatMessages.map(m => {
    const mine = m.sender_id === state.user.id;
    return `<div class="msg ${mine ? 'me' : 'them'}">${esc(m.body)}<span class="msg-time">${fmtDate(m.created_at)}${mine ? (m.read_at ? ' · ✓✓' : ' · ✓') : ''}</span></div>`;
  }).join('') : `<div class="empty" style="border:0"><div class="empty-ico">💬</div><h4>${t('common.empty')}</h4><p>Qor fariintaada ugu horreysa.</p></div>`;
  body.scrollTop = body.scrollHeight;
}
function subscribeChat(orderId) {
  if (!orderId) return;
  if (state.chatChannel) db.removeChannel(state.chatChannel);
  state.chatChannel = db.channel(`chat-${orderId}`)
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'order_messages', filter: `order_id=eq.${orderId}` }, async (payload) => {
      state.chatMessages.push(payload.new);
      renderChatMessages();
      if (payload.new.recipient_id === state.user.id) {
        await db.from('order_messages').update({ read_at: new Date().toISOString() }).eq('id', payload.new.id);
      }
    })
    .subscribe();
}
function leaveChat() {
  if (state.chatChannel) { db.removeChannel(state.chatChannel); state.chatChannel = null; }
  state.chatOrder = null;
  state.chatOtherName = '';
  navigate('chat-list');
}
async function sendMessage(e, orderId) {
  e.preventDefault();
  if (!orderId || !state.chatOrder) return;
  const input = $('chatInput');
  const body = input.value.trim();
  if (!body) return;
  const o = state.chatOrder;
  let recipient = o.user_id;
  if (o.user_id === state.user.id) {
    const { data: driverInfo, error: driverError } = await db.from('drivers').select('user_id').eq('id', o.driver_id).maybeSingle();
    if (driverError || !driverInfo?.user_id) return toast(friendlyError(driverError || new Error('Darawalka lama helin.')), 'error');
    recipient = driverInfo.user_id;
  }
  input.value = '';
  const { error } = await db.from('order_messages').insert({ order_id: orderId, sender_id: state.user.id, recipient_id: recipient, body });
  if (error) toast(friendlyError(error), 'error');
}

/* =========================================================
   NOTIFICATIONS
   ========================================================= */
async function refreshUnread() {
  if (!state.user?.id) return;
  const { count } = await db.from('notifications').select('*', { count: 'exact', head: true }).eq('user_id', state.user.id).is('read_at', null);
  setBadge(count || 0);
}
function subscribeNotifications() {
  const uid = state.user?.id || FALLBACK_UUID;
  if (state.notifChannel) db.removeChannel(state.notifChannel);
  state.notifChannel = db.channel(`notif-${uid}`)
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'notifications', filter: `user_id=eq.${uid}` }, (payload) => {
      setBadge(state.unread + 1);
      toast(payload.new.title || 'Ogeysiis cusub');
      if (state.screen === 'notifications') renderNotifications();
    })
    .subscribe();
}
function subscribeOrders() {
  const uid = state.user?.id || FALLBACK_UUID;
  if (state.orderChannel) db.removeChannel(state.orderChannel);
  const filter = state.role === 'driver' && state.driver ? null : `user_id=eq.${uid}`;
  state.orderChannel = db.channel(`orders-${uid}`)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'orders', ...(filter ? { filter } : {}) }, () => {
      if (['orders', 'order-detail', 'home', 'driver-home'].includes(state.screen)) render();
    })
    .subscribe();
}
async function renderNotifications() {
  if (!state.user?.id) return;
  const { data, error } = await db.from('notifications').select('*').eq('user_id', state.user.id).order('created_at', { ascending: false }).limit(60);
  if (error) throw error;
  $('screen').innerHTML = `
    <div class="page-head" style="display:flex;justify-content:space-between;align-items:start">
      <div><h2>${t('notif.title')}</h2><p>${t('common.unread')}: ${state.unread}</p></div>
      <button class="btn btn-sm btn-secondary" onclick="App.markAllRead()">${t('notif.markAll')}</button>
    </div>
    ${data?.length ? data.map(n => `
      <button type="button" class="card notification-card" style="${n.read_at ? '' : 'border-color:var(--line-strong)'}" onclick="App.openNotification('${n.id}')">
        <div class="notification-card-head"><p class="card-title" style="font-size:14px">${esc(n.title || 'Ogeysiis')}</p>${!n.read_at ? '<span class="badge-pill new">Cusub</span>' : ''}</div>
        <p class="card-sub">${esc(n.body || '')}</p>
        ${n.image_url ? '<div class="notification-image-indicator">Sawir ayaa ku lifaaqan · Taabo si aad u aragto</div>' : ''}
        <p class="card-sub" style="font-size:11px;margin-top:8px">${fmtDate(n.created_at)}</p>
      </button>`).join('') : emptyBox('🔔', t('common.empty'), 'Ma jiraan ogeysiisyo.')}
  `;
}
async function openNotification(id) {
  if (!state.user?.id || !id) return;
  const { data: n, error } = await db.from('notifications').select('*').eq('id', id).eq('user_id', state.user.id).single();
  if (error) { toast(friendlyError(error), 'error'); return; }
  if (!n.read_at) {
    const { error: readError } = await db.from('notifications').update({ read_at: new Date().toISOString() }).eq('id', id).eq('user_id', state.user.id);
    if (!readError) { state.unread = Math.max(0, Number(state.unread || 0) - 1); setBadge(state.unread); }
  }
  openModal(`
    <div class="modal-head"><h3>${esc(n.title || 'Ogeysiis')}</h3><button class="modal-close" onclick="App.closeModal()">×</button></div>
    ${n.image_url ? `<img class="notification-detail-image" src="${esc(n.image_url)}" alt="Sawirka ogeysiiska" />` : ''}
    <p class="notification-detail-body">${esc(n.body || '')}</p>
    <p class="card-sub notification-detail-date">${fmtDate(n.created_at)}</p>
    <button class="btn btn-primary btn-block" onclick="App.closeModal()">Xir</button>
  `, 'center');
}
async function markAllRead() {
  if (!state.user?.id) return;
  showLoading();
  try {
    const { error } = await db.from('notifications').update({ read_at: new Date().toISOString() }).eq('user_id', state.user.id).is('read_at', null);
    if (error) throw error;
    setBadge(0);
    renderNotifications();
  } catch (err) { toast(friendlyError(err), 'error'); }
  finally { showLoading(false); }
}

/* =========================================================
   COMMUNITY (Using specific columns)
   ========================================================= */
async function renderCommunityHub(){
  state.communityTab=state.communityTab||'community';
  if(state.communityTab==='chat')await renderChatList();else await renderCommunity();
  $('screen').insertAdjacentHTML('afterbegin',`<div class="social-tabs"><button class="${state.communityTab==='community'?'active':''}" onclick="App.setCommunityTab('community')">◎ ${t('community.tab')}</button><button class="${state.communityTab==='chat'?'active':''}" onclick="App.setCommunityTab('chat')">◉ ${t('community.chatTab')}</button></div>`);
}
function setCommunityTab(tab){state.communityTab=tab==='chat'?'chat':'community';if(state.directChatChannel){db.removeChannel(state.directChatChannel);state.directChatChannel=null;}navigate('community-hub');}
async function renderCommunity(){
  let posts=[],comments=[],likes=[],follows=[];
  try{
    const {data:pData,error:pErr}=await db.from('community_posts').select('*').order('created_at',{ascending:false}).limit(40);if(pErr)throw pErr;posts=pData||[];
    if(posts.length){const ids=posts.map(p=>p.id),authors=[...new Set(posts.map(p=>p.user_id).filter(id=>id&&id!==state.user.id))];
      const [{data:cData},{data:lData},{data:fData}]=await Promise.all([
        db.from('community_comments').select('*').in('post_id',ids),
        db.from('community_likes').select('post_id,user_id').in('post_id',ids),
        authors.length?db.from('community_follows').select('following_id').eq('follower_id',state.user.id).in('following_id',authors):Promise.resolve({data:[]})
      ]);comments=cData||[];likes=lData||[];follows=fData||[];
    }
  }catch(err){console.error('Cilad Bulsho:',err);toast(friendlyError(err),'error');}
  $('screen').innerHTML=`<div class="page-head" style="display:flex;justify-content:space-between;align-items:start"><div><h2>${t('community.heading')}</h2><p>${t('community.description')}</p></div><button class="btn btn-sm btn-primary" onclick="App.openNewPost()">+ Qoraal cusub</button></div>
  ${posts.length?posts.map(p=>{const name=p.author_name||'IG User',own=p.user_id===state.user.id,pl=likes.filter(l=>l.post_id===p.id),liked=pl.some(l=>l.user_id===state.user.id),cc=comments.filter(c=>c.post_id===p.id).length,following=follows.some(f=>f.following_id===p.user_id);
  return `<div class="card post-card"><div class="post-head"><div class="post-avatar">${esc(initials(name))}</div><div class="post-meta"><strong><button type="button" class="post-author-link" onclick="App.openUserProfile('${p.user_id}')">${esc(name)}</button></strong><span>${fmtDate(p.created_at)}</span></div>${!own?'<button class="post-follow '+(following?'following':'')+'" onclick="App.toggleFollow(\''+p.user_id+'\')">'+(following?t('community.following'):t('community.follow'))+'</button>':''}</div>${p.body?'<p class="post-body">'+esc(p.body)+'</p>':''}${p.image_url?'<img class="post-image" src="'+esc(p.image_url)+'" alt="Post image" loading="lazy">':''}<div class="post-actions"><button class="post-action ${liked?'liked':''}" onclick="App.toggleLike('${p.id}')">${liked?'♥ '+t('community.loved'):'♡ '+t('community.love')} · ${pl.length}</button><button type="button" class="post-action post-comment-action" aria-label="Comments" onclick="App.openComments('${p.id}')"><svg class="post-comment-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.5a8.5 8.5 0 0 1-8.5 8.5 8.4 8.4 0 0 1-4-.95L3 21l1.95-5A8.4 8.4 0 0 1 4 12a8.5 8.5 0 0 1 8.5-8.5h.5a8.5 8.5 0 0 1 7.5 7.5z"/><path d="M8 12h.01M12 12h.01M16 12h.01"/></svg><span>${t('community.commentLabel')}</span><strong>${cc}</strong></button></div></div>`;}).join(''):emptyBox('◎',t('community.emptyTitle'),t('community.emptyHint'))}`;
}
async function toggleLike(postId){
 const {data:ex,error}=await db.from('community_likes').select('id').eq('post_id',postId).eq('user_id',state.user.id).maybeSingle();if(error)return toast(friendlyError(error),'error');
 const result=ex?await db.from('community_likes').delete().eq('id',ex.id):await db.from('community_likes').insert({post_id:postId,user_id:state.user.id});
 if(result.error)return toast(friendlyError(result.error),'error');if(state.screen==='community-hub')await renderCommunityHub();else await renderCommunity();
}
async function toggleFollow(userId){
 if(!userId||userId===state.user.id)return;
 const {data:ex,error}=await db.from('community_follows').select('id').eq('follower_id',state.user.id).eq('following_id',userId).maybeSingle();if(error)return toast(friendlyError(error),'error');
 const result=ex?await db.from('community_follows').delete().eq('id',ex.id):await db.from('community_follows').insert({follower_id:state.user.id,following_id:userId});
 if(result.error)return toast(friendlyError(result.error),'error');
 if(state.profileListMode==='followers'){await openFollowers();return;}if(state.profileListMode==='following'){await openFollowing();return;}
 if(state.screen==='community-hub')await renderCommunityHub();else await renderCommunity();
}
async function openUserProfile(userId){if(!userId)return;state.profileReturnScreen='account';closeModal();navigate('profile',userId);}
async function openFollowers(){
 if(!state.user?.id)return;
 state.profileListMode='followers';
 try{
  const {data:rels,error}=await db.from('community_follows').select('follower_id').eq('following_id',state.user.id).order('created_at',{ascending:false});
  if(error)throw error;
  const ids=[...new Set((rels||[]).map(x=>x.follower_id).filter(id=>id&&id!==state.user.id))];
  if(!ids.length){openModal('<div class="modal-head"><h3>'+t('social.followersTitle')+'</h3><button class="modal-close" onclick="App.closeModal()">×</button></div><div class="profile-muted" style="padding:24px;text-align:center">'+t('social.noFollowers')+'</div>');return;}
  const [{data:profiles,error:pe},{data:mine,error:me}]=await Promise.all([
   db.rpc('igakeen_get_public_profiles',{p_user_ids:ids}),
   db.from('community_follows').select('following_id').eq('follower_id',state.user.id).in('following_id',ids)
  ]);
  if(pe)throw pe;if(me)throw me;
  const map=new Map((profiles||[]).map(p=>[p.id,p]));
  const following=new Set((mine||[]).map(x=>x.following_id));
  openModal('<div class="modal-head"><h3>'+t('social.followersTitle')+' · '+ids.length+'</h3><button class="modal-close" onclick="App.closeModal()">×</button></div><div class="followers-list">'+ids.map(id=>{const p=map.get(id)||{},name=p.full_name||'IG User',avatar=p.avatar_url?'<img src="'+esc(p.avatar_url)+'" alt="">':esc(initials(name)),isFollowing=following.has(id);return '<div class="follower-row"><button type="button" class="follower-identity follower-profile-link" onclick="App.openUserProfile(\''+id+'\')" aria-label="'+t('social.openProfile')+'"><div class="follower-avatar">'+avatar+'</div><strong>'+esc(name)+'</strong></button><button class="btn btn-sm '+(isFollowing?'btn-secondary':'btn-primary')+'" onclick="App.toggleFollow(\''+id+'\')">'+(isFollowing?t('social.mutual'):t('social.followBack'))+'</button></div>';}).join('')+'</div>');
 }catch(err){toast(friendlyError(err),'error');}
}
async function openFollowing(){
 if(!state.user?.id)return;
 state.profileListMode='following';
 try{
  const {data:rels,error}=await db.from('community_follows').select('following_id').eq('follower_id',state.user.id).order('created_at',{ascending:false});
  if(error)throw error;
  const ids=[...new Set((rels||[]).map(x=>x.following_id).filter(id=>id&&id!==state.user.id))];
  if(!ids.length){openModal('<div class="modal-head"><h3>'+t('social.followingTitle')+'</h3><button class="modal-close" onclick="App.closeModal()">×</button></div><div class="profile-muted" style="padding:24px;text-align:center">'+t('social.noFollowing')+'</div>');return;}
  const [{data:profiles,error:pe},{data:theirs,error:te}]=await Promise.all([
   db.rpc('igakeen_get_public_profiles',{p_user_ids:ids}),
   db.from('community_follows').select('follower_id').eq('following_id',state.user.id).in('follower_id',ids)
  ]);
  if(pe)throw pe;if(te)throw te;
  const map=new Map((profiles||[]).map(p=>[p.id,p]));
  const followers=new Set((theirs||[]).map(x=>x.follower_id));
  openModal('<div class="modal-head"><h3>'+t('social.followingTitle')+' · '+ids.length+'</h3><button class="modal-close" onclick="App.closeModal()">×</button></div><div class="followers-list">'+ids.map(id=>{const p=map.get(id)||{},name=p.full_name||'IG User',avatar=p.avatar_url?'<img src="'+esc(p.avatar_url)+'" alt="">':esc(initials(name)),mutual=followers.has(id);return '<div class="follower-row"><button type="button" class="follower-identity follower-profile-link" onclick="App.openUserProfile(\''+id+'\')" aria-label="'+t('social.openProfile')+'"><div class="follower-avatar">'+avatar+'</div><strong>'+esc(name)+'</strong></button><button class="btn btn-sm btn-secondary" onclick="App.toggleFollow(\''+id+'\')">'+(mutual?t('social.mutual'):t('social.followingRemove'))+'</button></div>';}).join('')+'</div>');
 }catch(err){toast(friendlyError(err),'error');}
}
function openNewPost() {
  openModal(`
    <div class="modal-head"><h3>${t('community.newPost')}</h3><button class="modal-close" onclick="App.closeModal()">×</button></div>
    <form onsubmit="App.createPost(event)" class="auth-form">
      <label class="field"><span>${t('community.newPost')}</span><textarea id="postBody" placeholder="${t('community.newPostPlaceholder')}" required></textarea></label>
      <label class="field"><span>${t('community.optionalImage')}</span><input type="file" id="postImage" accept="image/*" /></label>
      <button class="btn btn-primary btn-block" type="submit">${t('community.post')}</button>
    </form>
  `);
}
async function createPost(e) {
  e.preventDefault();
  if (!state.user?.id) return toast('Fadlan mar kale gal (Login).', 'error');
  showLoading();
  
  try {
    let imageUrl = null;
    const file = $('postImage').files[0];
    if (file) {
      try {
        imageUrl = await uploadFile('community', `${state.user.id}/${Date.now()}-${file.name}`, file);
      } catch (err) {
        console.warn('Image upload failed:', err);
        toast('Sawirka lama soo gelin karin. (Hubi Storage-ka Supabase)', 'error');
      }
    }

    const payload = {
      user_id: state.user.id,
      author_name: state.profile?.full_name || state.user.email?.split('@')[0] || 'IG User',
      body: $('postBody').value.trim(),
      image_url: imageUrl,
      likes_count: 0
    };

    const { error } = await db.from('community_posts').insert(payload);
    if (error) throw error;
    
    closeModal();
    toast('Post waa la daabacay.', 'success');
    if(state.screen==='community-hub')await renderCommunityHub();else await renderCommunity();
  } catch (err) { 
    toast(friendlyError(err), 'error'); 
  } finally { 
    showLoading(false); 
  }
}
async function toggleLike(postId) {
 if (!postId || !state.user?.id) return;
 try {
  const { data: existing, error: lookupError } = await db.from('community_likes').select('id').eq('post_id', postId).eq('user_id', state.user.id).maybeSingle();
  if (lookupError) throw lookupError;
  const result = existing ? await db.from('community_likes').delete().eq('id', existing.id) : await db.from('community_likes').insert({ post_id: postId, user_id: state.user.id });
  if (result.error) throw result.error;
  if (state.screen === 'community-hub') await renderCommunityHub(); else await renderCommunity();
 } catch (err) { console.error('Like failed:', err); toast(friendlyError(err), 'error'); }
}

async function openComments(postId) {
  if (!postId) return;

  let comments = [];

  try {
    // Halkan waxaan isticmaalaynaa RPC-ga aan SQL-ka ku abuurnay si ammaan ah
    const { data, error } = await db.rpc('igakeen_get_community_comments', { p_post_id: postId });
    
    if (error) throw error;
    comments = data || [];

  } catch (err) {
    console.error('Comments fetch error:', err);
    return toast(
      t('community.commentLoadError'),
      'error'
    );
  }

  openModal(`
    <div class="modal-head">
      <h3>${t('community.comment')}</h3>
      <button class="modal-close" onclick="App.closeModal()">×</button>
    </div>

    <div style="max-height:40dvh;overflow:auto;margin-bottom:12px">
      ${
        comments.length
          ? comments.map(c => `
            <div class="list-item">
              <div class="post-avatar">
                ${c.author_avatar_url ? `<img src="${esc(c.author_avatar_url)}" alt="">` : esc(initials(c.author_name))}
              </div>
              <div class="list-main">
                <strong>${esc(c.author_name)}</strong>
                <p>${esc(c.body)}</p>
                <p style="font-size:10px">${fmtDate(c.created_at)}</p>
              </div>
            </div>
          `).join('')
          : emptyBox(
              '💬',
              t('common.empty'),
              t('community.firstComment')
            )
      }
    </div>

    <form onsubmit="App.createComment(event, '${postId}')" class="auth-form">
      <label class="field">
        <span>${t('community.comment')}</span>
        <input
          id="commentBody"
          required
          maxlength="2000"
          placeholder="${t('community.writeComment')}"
        />
      </label>
      <button class="btn btn-primary btn-block" type="submit">
        ${t('common.send')}
      </button>
    </form>
  `);
}

async function createComment(e, postId) {
  e.preventDefault();

  if (!postId || !state.user?.id) {
    return toast('Fadlan marka hore gal akoonkaaga.', 'error');
  }

  const input = $('commentBody');
  const body = input?.value.trim();

  if (!body) return;
  if (body.length > 2000) {
    return toast('Faalladu kama badnaan karto 2000 xaraf.', 'error');
  }

  showLoading();

  try {
    // Halkan waxaa lagu darayaa author_id si sax ah (ma jiro author_name ama user_id)
    const { error } = await db
      .from('community_comments')
      .insert({
        post_id: postId,
        author_id: state.user.id,
        body: body
      });

    if (error) throw error;

    closeModal();
    toast('Faallo waa la daray.', 'success');
    if(state.screen==='community-hub')await renderCommunityHub();else await renderCommunity();
  } catch (err) {
    console.error('Comment insert error:', err);
    toast(friendlyError(err), 'error');
  } finally {
    showLoading(false);
  }
}

/* =========================================================
   ACCOUNT / PROFILE
   ========================================================= */
async function renderAccount() {
  await loadDriver();
  state.role = state.isAdmin ? 'admin' : (state.driver?.approval_status === 'approved' ? 'driver' : 'customer');
  buildNav();
  const p = state.profile || {};
  const staffCard = state.isAdmin ? '' : state.driver
    ? `<div class="card staff-status-card">
        <p class="card-title">Codsiga Shaqaalaha</p>
        <p class="card-sub">Qaybta: ${esc(serviceInfo(state.driver.service_type)[1])}</p>
        <p class="card-sub" style="margin-top:6px">${state.driver.approval_status === 'approved' ? '✓ Waa lagu aqbalay. Waxaad hadda heli kartaa qaybta shaqaalaha.' : state.driver.approval_status === 'suspended' ? 'Shaqadaada waxaa si ku-meel-gaar ah u hakiyay maamulka. Ma qaadan kartid dalabyo cusub.' : state.driver.approval_status === 'rejected' ? 'Codsiga waa la diiday. La xiriir maamulka si dib loogu eego.' : 'Codsigaaga waa la diray. Sug inta maamulka IGA KEEN uu ka go’aan gaarayo.'}</p>
        ${state.driver.approval_status === 'approved' ? '<button class="btn btn-primary btn-block" style="margin-top:12px" onclick="App.navigate(\'orders\')">Fur dalabyada shaqada</button>' : '<button class="btn btn-secondary btn-block" style="margin-top:12px" onclick="App.refreshStaffStatus()">Hubi xaaladda codsiga</button>'}
      </div>`
    : `<div class="card staff-join-card">
        <p class="card-title">Shaqaale noqo · Ka shaqee IGA KEEN</p>
        <p class="card-sub">Dooro adeegga aad rabto inaad ka shaqeyso. Codsigaaga adiga ayaa diraya, maamulka IGA KEEN ayaana ansixinaya.</p>
        <button class="btn btn-primary btn-block" style="margin-top:12px" onclick="App.openStaffApplication()">Codso shaqo</button>
      </div>`;
  $('screen').innerHTML = `
    <div class="page-head"><h2>${t('account.profile')}</h2><p>${state.role === 'admin' ? 'Maamule' : state.role === 'driver' ? 'Shaqaale / Darawal' : 'Macmiil'}</p></div>
    <div class="card" style="text-align:center">
      <div class="logo-mark" style="margin-bottom:10px">${p.avatar_url ? `<img src="${esc(p.avatar_url)}" style="width:100%;height:100%;object-fit:cover;border-radius:inherit">` : esc(initials(p.full_name))}</div>
      <p class="card-title">${esc(p.full_name || 'IG User')}</p>
      <p class="card-sub">${esc(p.phone || '—')}</p>
      <p class="card-sub" style="font-size:11px">${esc(state.user?.email || '')}</p>
      <button class="btn btn-secondary btn-block btn-sm" style="margin-top:14px" onclick="App.openEditProfile()">${t('account.edit')}</button>
    </div>
    <div class="card">
      <div class="list-item"><div class="list-main"><strong>${t('account.language')}</strong><p>Soomaali / English / العربية</p></div>
        <select onchange="App.setLanguage(this.value)" style="border:1px solid var(--line);background:var(--bg);border-radius:10px;padding:8px">
          <option value="so" ${state.lang === 'so' ? 'selected' : ''}>Soomaali</option>
          <option value="en" ${state.lang === 'en' ? 'selected' : ''}>English</option>
          <option value="ar" ${state.lang === 'ar' ? 'selected' : ''}>العربية</option>
        </select>
      </div>
      <div class="list-item"><div class="list-main"><strong>${t('account.theme')}</strong><p id="themeStatus">${state.theme === 'dark' ? t('account.dark') : t('account.light')}</p></div>
        <button id="themeSwitch" class="profile-switch ${state.theme === 'dark' ? 'on' : ''}" type="button" role="switch" aria-label="Dark mode" aria-pressed="${state.theme === 'dark'}" onclick="App.toggleTheme()"><span></span></button>
      </div>
    </div>
${staffCard}
    <div class="card"><p class="card-title">Nooca Akoonka</p><p class="card-sub">${state.role === 'admin' ? 'Maamule' : state.role === 'driver' ? 'Shaqaale / Darawal' : 'Macmiil'}</p></div>
    <button class="btn btn-danger btn-block" style="margin-top:14px" onclick="App.logout()">${t('account.logout')}</button>
  `;
}
function openStaffApplication() {
  if (state.driver) return toast('Codsi hore ayuu kuugu jiraa. Hubi xaaladdiisa.', 'error');
  const p = state.profile || {};
  openModal(`
    <div class="modal-head"><h3>Codso inaad Shaqaale noqoto</h3><button class="modal-close" onclick="App.closeModal()">×</button></div>
    <form onsubmit="App.submitStaffApplication(event)" class="auth-form">
      <p class="card-sub">Dooro qaybta aad ka shaqaynayso. Maamulka ayaa codsigaaga dib u eegaya ka hor inta aanad dalabyo helin.</p>
      <label class="field"><span>Magaca oo buuxa</span><input id="staffName" required maxlength="120" value="${esc(p.full_name || '')}" /></label>
      <label class="field"><span>Telefoon</span><input id="staffPhone" type="tel" required maxlength="40" value="${esc(p.phone || '')}" /></label>
      <label class="field"><span>Qaybta shaqada</span><select id="staffService" required>
        <option value="delivery">Delivery</option><option value="taxi">Taxi</option><option value="bajaaj">Bajaaj</option><option value="safar">Safar</option>
      </select></label>
      <label class="field"><span>Faahfaahinta gaadiidka / qalabka (haddii loo baahdo)</span><input id="staffVehicle" maxlength="160" placeholder="Tusaale: Mooto, Toyota Vitz..." /></label>
      <button class="btn btn-primary btn-block" type="submit">Dir codsiga</button>
    </form>
  `);
}
async function submitStaffApplication(e) {
  e.preventDefault();
  if (!state.user?.id || state.driver) return toast('Codsi shaqaale hore ayuu kuugu jiraa.', 'error');
  const full_name = $('staffName').value.trim();
  const phone = $('staffPhone').value.trim();
  const service_type = $('staffService').value;
  const vehicle_description = $('staffVehicle').value.trim();
  if (!full_name || !phone || !['taxi','bajaaj','delivery','safar'].includes(service_type)) return toast('Fadlan buuxi xogta saxda ah.', 'error');
  showLoading();
  try {
    const { data, error } = await db.from('drivers').insert({
      user_id: state.user.id, full_name, phone, service_type, vehicle_description,
      approval_status: 'pending', is_online: false, is_available: false
    }).select('*').single();
    if (error) throw error;
    state.driver = data;
    state.role = 'customer';
    closeModal();
    buildNav();
    toast('Codsiga shaqaalaha waa la diray. Sug ansixinta maamulka.', 'success');
    await renderAccount();
  } catch (err) { toast(friendlyError(err), 'error'); }
  finally { showLoading(false); }
}
async function refreshStaffStatus() {
  showLoading();
  try {
    await loadDriver();
    state.role = state.isAdmin ? 'admin' : (state.driver?.approval_status === 'approved' ? 'driver' : 'customer');
    buildNav();
    await renderAccount();
    toast(state.role === 'driver' ? 'Waa lagu aqbalay! Qaybta shaqaalaha waa kuu diyaar.' : 'Xaaladda codsiga waa la cusboonaysiiyay.', 'success');
  } catch (err) { toast(friendlyError(err), 'error'); }
  finally { showLoading(false); }
}
function openEditProfile() {
  const p = state.profile || {};
  openModal(`
    <div class="modal-head"><h3>${t('account.edit')}</h3><button class="modal-close" onclick="App.closeModal()">×</button></div>
    <form onsubmit="App.saveProfile(event)" class="auth-form">
      <label class="field"><span>${t('auth.fullName')}</span><input id="editName" required value="${esc(p.full_name || '')}" /></label>
      <label class="field"><span>${t('auth.phone')}</span><input id="editPhone" type="tel" value="${esc(p.phone || '')}" /></label>
      <label class="field"><span>Avatar</span><input type="file" id="editAvatar" accept="image/*" /></label>
      <button class="btn btn-primary btn-block" type="submit">${t('common.save')}</button>
    </form>
  `);
}
async function saveProfile(e) {
  e.preventDefault();
  if (!state.user?.id) return;
  showLoading();
  try {
    let avatar_url = state.profile?.avatar_url || null;
    const file = $('editAvatar').files[0];
    if (file) avatar_url = await uploadFile('avatars', `${state.user.id}/avatar-${Date.now()}.${file.name.split('.').pop()}`, file);
    const { error } = await db.from('profiles').update({ full_name: $('editName').value.trim(), phone: $('editPhone').value.trim(), avatar_url }).eq('id', state.user.id);
    if (error) throw error;
    closeModal();
    await loadProfile();
    toast(t('account.saved'), 'success');
    renderAccount();
  } catch (err) { toast(friendlyError(err), 'error'); }
  finally { showLoading(false); }
}
async function renderProfileView(userId) {
  if (!userId) {
    toast('Akoonka lama helin.', 'error');
    return navigate('community');
  }
  const { data: p } = await db.from('profiles').select('*').eq('id', userId).maybeSingle();
  if (!p) throw new Error('Profile not found');
  const { data: posts } = await db.from('community_posts').select('*').eq('author_id', userId).order('created_at', { ascending: false }).limit(20);
  $('screen').innerHTML = `
    <button class="link-btn" style="text-align:left;padding:0;margin-bottom:12px" onclick="App.navigate('community')">← ${t('common.back')}</button>
    <div class="card" style="text-align:center">
      <div class="logo-mark">${p.avatar_url ? `<img src="${esc(p.avatar_url)}" style="width:100%;height:100%;object-fit:cover;border-radius:inherit">` : esc(initials(p.full_name))}</div>
      <p class="card-title">${esc(p.full_name)}</p>
      <p class="card-sub">${esc(p.role)} · ${fmtDate(p.created_at)}</p>
    </div>
    <div class="section-row"><h3>Posts</h3></div>
    ${(posts || []).length ? posts.map(x => `<div class="card"><p class="post-body">${esc(x.body || '')}</p><p class="card-sub">${fmtDate(x.created_at)}</p></div>`).join('') : emptyBox('◎', t('common.empty'), 'Ma jiraan posts.')}
  `;
}

/* =========================================================
   ADMIN DASHBOARD
   ========================================================= */
async function renderAdminDashboard() {
  if (!state.isAdmin) {
    $('screen').innerHTML = `<div class="empty"><div class="empty-ico">⛔</div><h4>Ma haysato fasax</h4><p>Boggan waa maamulka kaliya.</p></div>`;
    return;
  }

  const safeCount = async (table, apply) => {
    try {
      let q = db.from(table).select('*', { count: 'exact', head: true });
      if (apply) q = apply(q);
      const { count, error } = await q;
      if (error) return 0;
      return count || 0;
    } catch (err) {
      return 0;
    }
  };

  const [total, news, active, completed, pendingDrivers, pendingFees, customers, approvedDrivers] = await Promise.all([
    safeCount('orders'), 
    safeCount('orders', q => q.eq('status', 'new')), 
    safeCount('orders', q => q.in('status', ['confirmed', 'in_progress'])),
    safeCount('orders', q => q.eq('status', 'completed')), 
    safeCount('drivers', q => q.eq('approval_status', 'pending')),
    safeCount('driver_fee_payments', q => q.eq('status', 'pending')), 
    safeCount('profiles', q => q.eq('role', 'customer')),
    safeCount('drivers', q => q.eq('approval_status', 'approved'))
  ]);

  const cards = [
    [t('admin.totalOrders'), total], [t('admin.newOrders'), news],
    [t('admin.activeOrders'), active], [t('admin.completedOrders'), completed],
    [t('admin.pendingDrivers'), pendingDrivers], [t('admin.pendingFees'), pendingFees],
    [t('admin.customersCount'), customers], [t('admin.approvedDrivers'), approvedDrivers]
  ];
  
  $('screen').innerHTML = `
    <div class="page-head"><h2>${t('nav.dashboard')}</h2><p>IGA KEEN Admin</p></div>
    <div class="stat-grid">${cards.map(([label, val]) => `<div class="stat-card"><span>${esc(label)}</span><strong>${val || 0}</strong></div>`).join('')}</div>
    <div class="section-row"><h3>Quick actions</h3></div>
    <div class="card" style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
      <button class="btn btn-secondary" onclick="App.navigate('admin-drivers')">🚕 ${t('admin.drivers')}</button>
      <button class="btn btn-secondary" onclick="App.navigate('admin-fees')">💳 ${t('admin.fees')}</button>
      <button class="btn btn-secondary" onclick="App.navigate('admin-orders')">🧾 ${t('admin.orders')}</button><button class="btn btn-secondary" onclick="App.navigate('admin-shopping')">🌍 Suuqyada Caalamiga</button>
      <button class="btn btn-secondary" onclick="App.navigate('admin-community')">◎ Maamulka Bulshada</button>
      <button class="btn btn-secondary" onclick="App.navigate('admin-users')">👥 Maamulka Akoonnada</button>
      <button class="btn btn-secondary" onclick="App.navigate('admin-fees')">💳 ${t('admin.fees')}</button>
      <button class="btn btn-secondary" onclick="App.navigate('admin-notifications')">📢 Ogeysiisyada</button>
      <button class="btn btn-secondary" onclick="App.navigate('admin-notes')">📝 Notes</button>
      <button class="btn btn-secondary" onclick="App.navigate('admin-settings')">⚙ ${t('admin.settings')}</button>
    </div>
  `;
}
async function renderAdminCommunity() {
  if (!state.isAdmin) return;
  let posts = [], comments = [];
  try {
    const { data, error } = await db.from('community_posts').select('*').order('created_at', { ascending: false }).limit(80);
    if (error) throw error;
    posts = data || [];
    if (posts.length) {
      const { data: rows, error: ce } = await db.from('community_comments').select('*').in('post_id', posts.map(p => p.id)).order('created_at', { ascending: false });
      if (ce) throw ce;
      comments = rows || [];
    }
  } catch (err) { toast(friendlyError(err), 'error'); }
  $('screen').innerHTML = `
    <div class="page-head"><h2>Maamulka Bulshada</h2><p>Maamul qoraallada iyo faallooyinka dadka.</p></div>
    ${posts.length ? posts.map(p => {
      const related = comments.filter(c => c.post_id === p.id);
      return `<div class="card admin-community-card">
        <div class="post-head"><div class="post-avatar">${esc(initials(p.author_name || 'IG User'))}</div><div class="post-meta"><strong>${esc(p.author_name || 'IG User')}</strong><span>${fmtDate(p.created_at)}</span></div></div>
        ${p.body ? `<p class="post-body">${esc(p.body)}</p>` : ''}
        ${p.image_url ? `<img class="post-image" src="${esc(p.image_url)}" alt="Post image" loading="lazy">` : ''}
        <div class="admin-moderation-row"><span>${related.length} faallo</span><button class="btn btn-sm btn-danger" onclick="App.adminDeletePost('${p.id}')">Tirtir qoraalka</button></div>
        ${related.map(cm => `<div class="admin-comment-row"><div><strong>${esc(cm.author_name || 'Isticmaale')}</strong><p>${esc(cm.body || '')}</p><small>${fmtDate(cm.created_at)}</small></div><button class="btn btn-sm btn-danger" onclick="App.adminDeleteComment('${cm.id}')">Tirtir</button></div>`).join('')}
      </div>`;
    }).join('') : emptyBox('◎','Bulsho madhan','Weli qoraallo lama soo dhigin.')}
  `;
}
async function adminDeleteComment(commentId) {
  if (!state.isAdmin || !commentId || !confirm('Ma hubtaa inaad faalladan tirtirayso?')) return;
  showLoading();
  try {
    const { error } = await db.from('community_comments').delete().eq('id', commentId);
    if (error) throw error;
    toast('Faallada waa la tirtiray.', 'success');
    await renderAdminCommunity();
  } catch (err) { toast(friendlyError(err), 'error'); }
  finally { showLoading(false); }
}
async function adminDeletePost(postId) {
  if (!state.isAdmin || !postId || !confirm('Qoraalkan iyo faallooyinkiisa ma tirtiraysaa? Tallaabadan dib looma celin karo.')) return;
  showLoading();
  try {
    const { error: ce } = await db.from('community_comments').delete().eq('post_id', postId);
    if (ce) throw ce;
    const { error: le } = await db.from('community_likes').delete().eq('post_id', postId);
    if (le) throw le;
    const { error } = await db.from('community_posts').delete().eq('id', postId);
    if (error) throw error;
    toast('Qoraalka iyo faallooyinkiisa waa la tirtiray.', 'success');
    await renderAdminCommunity();
  } catch (err) { toast(friendlyError(err), 'error'); }
  finally { showLoading(false); }
}
async function renderAdminUsers() {
  if (!state.isAdmin) return;
  let users = [], restrictions = [];
  try {
    const [{ data, error }, { data: blockedRows, error: re }] = await Promise.all([
      db.from('profiles').select('id,full_name,phone,role,created_at').order('created_at', { ascending: false }).limit(200),
      db.from('account_restrictions').select('user_id,is_blocked,reason')
    ]);
    if (error) throw error;
    if (re) throw re;
    users = data || []; restrictions = blockedRows || [];
  } catch (err) { toast(friendlyError(err), 'error'); }
  $('screen').innerHTML = `
    <div class="page-head"><h2>Maamulka Akoonnada</h2><p>${users.length} isticmaalayaal · Ilaa 200 akoon ee ugu dambeeyay</p></div>
    ${users.length ? users.map(u => {
      const restriction = restrictions.find(x => x.user_id === u.id && x.is_blocked);
      const isSelf = u.id === state.user.id;
      const isAdminUser = u.role === 'admin';
      return `<div class="card admin-user-card">
        <div class="admin-user-top"><div><p class="card-title">${esc(u.full_name || 'Isticmaale')}</p><p class="card-sub">${esc(u.phone || 'Telefoon lama hayo')} · ${esc(u.role || 'customer')}</p><small>${fmtDate(u.created_at)}</small></div><span class="badge-pill ${restriction ? 'cancel' : 'active'}">${restriction ? 'Xanniban' : 'Firfircoon'}</span></div>
        ${restriction?.reason ? `<p class="card-sub">Sabab: ${esc(restriction.reason)}</p>` : ''}
        ${isSelf || isAdminUser ? '<small>Admin lama xannibi karo halkan.</small>' : `<button class="btn btn-sm ${restriction ? 'btn-success' : 'btn-danger'}" style="margin-top:10px" onclick="App.adminToggleAccountBlock('${u.id}',${restriction ? 'false' : 'true'})">${restriction ? 'Ka qaad xannibaadda' : 'Xannib / xir akoonka'}</button>`}
      </div>`;
    }).join('') : emptyBox('👥','Isticmaalayaal lama helin','Xogta profiles lama soo bandhigi karin.')}
  `;
}
async function adminToggleAccountBlock(userId, blocked) {
  if (!state.isAdmin || !userId || userId === state.user.id) return;
  const promptText = blocked
    ? 'Ma hubtaa inaad akoonkan xannibayso? Qofku mar dambe app-ka ma geli karo, sessions-kiisana waa la joojinayaa.'
    : 'Ma hubtaa inaad xannibaadda akoonkan ka qaadayso?';
  if (!confirm(promptText)) return;
  showLoading();
  try {
    const { error } = await db.rpc('igakeen_admin_set_account_block', {
      p_user_id: userId, p_blocked: blocked,
      p_reason: blocked ? 'Xannibaad uu sameeyay maamulka IGA KEEN' : null
    });
    if (error) throw error;
    toast(blocked ? 'Akoonka waa la xannibay.' : 'Xannibaadda waa laga qaaday.', 'success');
    await renderAdminUsers();
  } catch (err) { toast(friendlyError(err), 'error'); }
  finally { showLoading(false); }
}

async function renderAdminOrders() {
  if (!state.isAdmin) return;
  let data = [];
  try {
    const res = await db.from('orders').select('*').order('created_at', { ascending: false }).limit(80);
    if (!res.error) data = res.data || [];
  } catch (err) {}
  $('screen').innerHTML = `
    <div class="page-head"><h2>${t('admin.orders')}</h2><p>Dhammaan dalabyada</p></div>
    ${data.length ? data.map(orderCard).join('') : emptyBox('🧾', t('common.empty'), 'Ma jiraan dalabyo ama lama heli karin xogta.')}
  `;
}
async function renderAdminDrivers() {
  if (!state.isAdmin) return;
  let data = [];
  try {
    const res = await db.from('drivers').select('*').order('created_at', { ascending: false });
    if (!res.error) data = res.data || [];
  } catch (err) {}
  const pending = data.filter(d => d.approval_status === 'pending').length;
  const active = data.filter(d => d.approval_status === 'approved').length;
  const suspended = data.filter(d => d.approval_status === 'suspended').length;
  $('screen').innerHTML = `
    <div class="page-head"><h2>${t('admin.drivers')}</h2><p>Sugitaan: ${pending} · Shaqaynaya: ${active} · La hakiyay: ${suspended}</p></div>
    ${data.length ? data.map(d => {
      const statusText = d.approval_status === 'approved' ? 'Shaqaynaya' : d.approval_status === 'suspended' ? 'Shaqada laga joojiyay' : d.approval_status === 'rejected' ? 'La diiday' : 'Sugitaan';
      const statusClass = d.approval_status === 'approved' ? 'active' : d.approval_status === 'suspended' || d.approval_status === 'rejected' ? 'cancel' : 'warn';
      const action = d.approval_status === 'pending'
        ? `<button class="btn btn-sm btn-success" onclick="App.adminDriverDecision('${d.id}','approved')">${t('admin.approve')}</button><button class="btn btn-sm btn-danger" onclick="App.adminDriverDecision('${d.id}','rejected')">${t('admin.reject')}</button>`
        : d.approval_status === 'approved'
          ? `<button class="btn btn-sm btn-danger" onclick="App.adminDriverDecision('${d.id}','suspended')">Shaqada ka jooji</button>`
          : d.approval_status === 'suspended'
            ? `<button class="btn btn-sm btn-success" onclick="App.adminDriverDecision('${d.id}','approved')">Dib u hawlgeli</button>`
            : `<button class="btn btn-sm btn-secondary" onclick="App.adminDriverDecision('${d.id}','pending')">Dib u fur codsiga</button>`;
      return `
        <div class="card">
          <div style="display:flex;justify-content:space-between;gap:8px;align-items:start">
            <div><p class="card-title">${esc(d.full_name || 'Driver')}</p><p class="card-sub">${esc(d.service_type)} · ${esc(d.phone || '—')}</p><p class="card-sub">${esc(d.vehicle_description || '')}</p></div>
            <span class="badge-pill ${statusClass}">${statusText}</span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">${action}</div>
        </div>`;
    }).join('') : emptyBox('🚕', t('common.empty'), 'Ma jiraan darawalo.')}
  `;
}
async function adminDriverDecision(driverId, status) {
  if (!driverId) return;
  showLoading();
  try {
    const { error } = await db.rpc('igakeen_admin_set_driver_approval', { p_driver_id: driverId, p_status: status });
    if (error) throw error;
    toast(status === 'approved' ? 'Darawalka waa la ansixiyay / dib loo hawlgeliyay.' : status === 'suspended' ? 'Darawalka shaqada waa laga hakiyay.' : status === 'pending' ? 'Codsiga darawalka dib ayaa loo furay.' : 'Darawalka waa la diiday.', 'success');
    renderAdminDrivers();
  } catch (err) { toast(friendlyError(err), 'error'); }
  finally { showLoading(false); }
}
async function renderAdminFees() {
  if (!state.isAdmin) return;
  let data = [];
  try {
    const res = await db.from('driver_fee_payments').select('*').order('created_at', { ascending: false }).limit(80);
    if (!res.error) data = res.data || [];
  } catch (err) {}

  $('screen').innerHTML = `
    <div class="page-head"><h2>${t('admin.fees')}</h2><p>${t('admin.pendingFees')}: ${data.filter(f => f.status === 'pending').length}</p></div>
    ${data.length ? data.map(f => `
      <div class="card">
        <div style="display:flex;justify-content:space-between;gap:8px">
          <div><p class="card-title">${fmtMoney(f.amount, f.currency)}</p><p class="card-sub">${esc(f.payment_reference || '—')}</p><p class="card-sub">${esc(f.payment_note || '')}</p><p class="card-sub" style="font-size:11px">${fmtDate(f.created_at)}</p></div>
          <span class="badge-pill ${f.status === 'confirmed' ? 'active' : f.status === 'rejected' ? 'cancel' : 'warn'}">${esc(f.status)}</span>
        </div>
        ${f.status === 'pending' ? `<div style="display:flex;gap:8px;margin-top:12px">
          <button class="btn btn-sm btn-success" onclick="App.adminFeeDecision('${f.id}','confirmed')">${t('admin.confirmFee')}</button>
          <button class="btn btn-sm btn-danger" onclick="App.adminFeeDecision('${f.id}','rejected')">${t('admin.rejectFee')}</button>
        </div>` : ''}
      </div>`).join('') : emptyBox('💳', t('common.empty'), 'Ma jiraan fee payments.')}
  `;
}
async function adminFeeDecision(paymentId, decision) {
  if (!paymentId) return;
  showLoading();
  try {
    const { error } = await db.rpc('igakeen_review_provider_fee', { p_payment_id: paymentId, p_decision: decision, p_review_note: null });
    if (error) throw error;
    toast(decision === 'confirmed' ? 'Fee waa la xaqiijiyay.' : 'Fee waa la diiday.', 'success');
    renderAdminFees();
  } catch (err) { toast(friendlyError(err), 'error'); }
  finally { showLoading(false); }
}
async function renderAdminSettings() {
  if (!state.isAdmin) return;
  const { data: fees } = await db.from('service_fees').select('*').order('service_type');
  $('screen').innerHTML = `
    <div class="page-head"><h2>${t('admin.settings')}</h2><p>${t('admin.serviceFees')}</p></div>
    ${(fees || []).map(f => `
      <div class="card">
        <p class="card-title">${esc(serviceInfo(f.service_type)[1])}</p>
        <form onsubmit="App.saveFee(event, '${f.service_type}')" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px">
          <label class="field"><span>Customer fee</span><input id="cf-${f.service_type}" type="number" step="0.01" value="${Number(f.customer_fee || 0)}" /></label>
          <label class="field"><span>Provider fee</span><input id="pf-${f.service_type}" type="number" step="0.01" value="${Number(f.provider_fee || 0)}" /></label>
          <button class="btn btn-sm btn-primary" style="grid-column:1/-1" type="submit">${t('common.save')}</button>
        </form>
      </div>`).join('') || emptyBox('⚙', t('common.empty'), 'Service fees ma jiraan.')}
    <div class="section-row"><h3>${t('admin.notifications')}</h3></div>
    <button class="btn btn-secondary btn-block" onclick="App.navigate('admin-notifications')">${t('admin.publishNotice')}</button>
  `;
}
async function saveFee(e, feeId) {
  e.preventDefault();
  if (!feeId) return;
  showLoading();
  try {
    const { error } = await db.from('service_fees').update({
      customer_fee: Number($(`cf-${feeId}`).value || 0),
      provider_fee: Number($(`pf-${feeId}`).value || 0),
      updated_at: new Date().toISOString()
    }).eq('service_type', feeId);
    if (error) throw error;
    toast(t('account.saved'), 'success');
  } catch (err) { toast(friendlyError(err), 'error'); }
  finally { showLoading(false); }
}
async function renderAdminNotifications() {
  if (!state.isAdmin) return;
  const { data: notices } = await db.from('app_notices').select('*').order('created_at', { ascending: false }).limit(20);
  $('screen').innerHTML = `
    <div class="page-head"><h2>${t('admin.notifications')}</h2><p>${t('admin.publishNotice')}</p></div>
    <form class="card" onsubmit="App.publishNotice(event)" style="display:grid;gap:12px">
      <label class="field"><span>Title</span><input id="noticeTitle" required /></label>
      <label class="field"><span>Body</span><textarea id="noticeBody" required></textarea></label>
      <label class="field"><span>${t('admin.audience')}</span><select id="noticeAudience">
        <option value="all">${t('admin.audienceAll')}</option>
        <option value="customers">${t('admin.audienceCustomers')}</option>
        <option value="drivers">${t('admin.audienceDrivers')}</option>
      </select></label>
      <label class="field"><span>Image (ikhtiyaari)</span><input type="file" id="noticeImage" accept="image/*" /></label>
      <button class="btn btn-primary btn-block" type="submit">${t('admin.publishNotice')}</button>
    </form>
    <div class="section-row"><h3>Published notices</h3></div>
    ${(notices || []).length ? notices.map(n => `<div class="card admin-notice-card"><div><p class="card-title">${esc(n.title)}</p><p class="card-sub">${esc(n.body)}</p>${n.image_url ? `<img class="admin-notice-preview" src="${esc(n.image_url)}" alt="Sawirka ogeysiiska" />` : ''}<p class="card-sub" style="font-size:11px">${fmtDate(n.created_at)} · ${esc(n.audience || 'all')}</p></div><button class="btn btn-sm btn-danger" onclick="App.adminDeleteNotice('${n.id}')">Tirtir ogeysiiska</button></div>`).join('') : emptyBox('📢', t('common.empty'), 'Ma jiraan notices.')}
  `;
}
async function renderAdminNotes() {
  if (!state.isAdmin) return;
  let notes = [];
  const { data, error } = await db.from('admin_notes').select('*').order('updated_at', { ascending: false }).limit(100);
  if (error) throw error;
  notes = data || [];
  $('screen').innerHTML = `
    <div class="page-head"><h2>📝 Admin Notes</h2><p>Qoraallo gudaha maamulka oo kaliya ay arki karaan admins.</p></div>
    <form class="card admin-note-form" onsubmit="App.adminSaveNote(event)">
      <label class="field"><span>Cinwaanka note-ka</span><input id="adminNoteTitle" required maxlength="120" placeholder="Tusaale: Hawlaha toddobaadka" /></label>
      <label class="field"><span>Faahfaahin</span><textarea id="adminNoteBody" required rows="5" placeholder="Qor xusuusin gudaha maamulka..."></textarea></label>
      <button class="btn btn-primary btn-block" type="submit">Kaydi note</button>
    </form>
    <div class="section-row"><h3>Notes kaydsan</h3></div>
    ${notes.length ? notes.map(n => `<article class="card admin-note-card"><div><strong>${esc(n.title)}</strong><p class="admin-note-body">${esc(n.body).replace(/\\n/g,'<br>')}</p><small>${fmtDate(n.updated_at || n.created_at)}</small></div><button class="btn btn-sm btn-danger" onclick="App.adminDeleteNote('${n.id}')">Tirtir</button></article>`).join('') : emptyBox('📝','Weli note ma jiro','Notes-ka maamulka halkan ayay ka muuqan doonaan.')}
  `;
}
async function adminSaveNote(e) {
  e.preventDefault();
  if (!state.isAdmin) return;
  const title = $('adminNoteTitle').value.trim(), body = $('adminNoteBody').value.trim();
  if (!title || !body) return;
  showLoading();
  try {
    const { error } = await db.from('admin_notes').insert({ admin_id: state.user.id, title, body });
    if (error) throw error;
    toast('Note-ka waa la kaydiyay.','success');
    await renderAdminNotes();
  } catch (err) { toast(friendlyError(err),'error'); }
  finally { showLoading(false); }
}
async function adminDeleteNote(id) {
  if (!state.isAdmin || !id || !confirm('Ma tirtiraysaa note-kan?')) return;
  showLoading();
  try {
    const { error } = await db.from('admin_notes').delete().eq('id',id);
    if (error) throw error;
    toast('Note-ka waa la tirtiray.','success');
    await renderAdminNotes();
  } catch (err) { toast(friendlyError(err),'error'); }
  finally { showLoading(false); }
}
async function adminDeleteNotice(id) {
  if (!state.isAdmin || !id || !confirm('Ma tirtiraysaa ogeysiiskan? Waxaa laga tirtirayaa liiska ogeysiisyada iyo sanduuqyada ogeysiiska ee isticmaalayaasha.')) return;
  showLoading();
  try {
    const { data, error } = await db.rpc('igakeen_admin_delete_notice', { p_notice_id: id });
    if (error) throw error;
    if (!data) throw new Error('Ogeysiiska lama helin ama hore ayaa loo tirtiray.');
    toast('Ogeysiiska iyo nuqulladiisii isticmaalayaasha waa la tirtiray.','success');
    await renderAdminNotifications();
  } catch (err) { toast(friendlyError(err),'error'); }
  finally { showLoading(false); }
}

async function publishNotice(e) {
  e.preventDefault();
  showLoading();
  try {
    let imageUrl = null;
    const file = $('noticeImage').files[0];
    if (file) imageUrl = await uploadFile('notifications', `${state.user.id}/${Date.now()}-${file.name}`, file);
    const { error } = await db.rpc('igakeen_publish_notice', {
      p_title: $('noticeTitle').value.trim(),
      p_body: $('noticeBody').value.trim(),
      p_audience: $('noticeAudience').value,
      p_image_url: imageUrl
    });
    if (error) throw error;
    toast('Ogeysiiska waa la daabacay.', 'success');
    renderAdminNotifications();
  } catch (err) { toast(friendlyError(err), 'error'); }
  finally { showLoading(false); }
}

/* =========================================================
   STORAGE
   ========================================================= */
async function uploadFile(bucket, path, file) {
  const { error } = await db.storage.from(bucket).upload(path, file, { cacheControl: '3600', upsert: true });
  if (error) throw error;
  const { data } = db.storage.from(bucket).getPublicUrl(path);
  return data.publicUrl;
}

/* =========================================================
   MODAL
   ========================================================= */
function openModal(html, cls = '') {
  const root = $('modalRoot');
  root.innerHTML = `<div class="modal-backdrop" onclick="if(event.target===this)App.closeModal()"><div class="modal-sheet ${cls}">${html}</div></div>`;
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  $('modalRoot').innerHTML = '';
  document.body.style.overflow = '';
}

/* =========================================================
   OFFLINE / ONLINE
   ========================================================= */
window.addEventListener('offline', () => toast(t('offline'), 'error'));
window.addEventListener('online', () => toast(t('online'), 'success'));

/* =========================================================
   AUTH STATE LISTENER
   ========================================================= */
db.auth.onAuthStateChange(async (event, session) => {
  if (event === 'PASSWORD_RECOVERY') {
    state.recoveryMode = true;
    openUpdatePassword();
    return;
  }
  if (event === 'SIGNED_OUT') {
    state.user = null; state.profile = null; state.driver = null; state.isAdmin = false;
    $('authScreen').classList.remove('hidden');
    $('appShell').classList.add('hidden');
    closeModal();
    return;
  }
  await handleSession(session);
});

/* =========================================================
   BOOT
   ========================================================= */
(function boot() {
  applyTheme();
  applyLanguage();
  signupRole();
  authTab('login');
  db.auth.getSession().then(({ data: { session } }) => handleSession(session));
})();

/* =========================================================
   GLOBAL APP API (used by inline handlers)
   ========================================================= */
window.App = {
  toggleTheme, cycleLanguage, setLanguage, authTab, signupRole, login, googleLogin, signup,
  openForgot, sendReset, openUpdatePassword, updatePassword, logout, navigate, render,
  startOrder, submitOrder, useLocation, setOrderLocationMode, submitGlobalShopping,
  openOrder, filterCustomerOrders, openChat, leaveChat, sendMessage,
  toggleOnline, acceptOrder, updateDriverOrderStatus, openFeeModal, submitFee,
  renderNotifications, openNotification, markAllRead,
  renderCommunity, renderCommunityHub, setCommunityTab, openDirectChat, closeDirectChat, sendDirectMessage, toggleFollow, openNewPost, createPost, toggleLike, openComments, createComment,
  renderAccount, openEditProfile, saveProfile, renderProfileView, openFollowers, openFollowing, openUserProfile, openStaffApplication, submitStaffApplication, refreshStaffStatus,
  renderAdminDashboard, renderAdminOrders, renderAdminDrivers, adminDriverDecision,
  renderAdminCommunity, adminDeletePost, adminDeleteComment, renderAdminUsers, adminToggleAccountBlock,
  renderAdminFees, adminFeeDecision, renderAdminSettings, saveFee,
  renderAdminNotifications, publishNotice, adminDeleteNotice,
  renderAdminNotes, adminSaveNote, adminDeleteNote,
  openModal, closeModal
};
/* Profile account refresh */

async function renderAccount(){
 await loadDriver();state.role=state.isAdmin?'admin':(state.driver?.approval_status==='approved'?'driver':'customer');buildNav();const p=state.profile||{};
 let d={};const pr=await db.from('profile_public').select('*').eq('user_id',state.user.id).maybeSingle();if(pr.error)throw pr.error;d=pr.data||{};if(!pr.data){const created=await db.from('profile_public').insert({user_id:state.user.id,display_name:p.full_name||'',avatar_url:p.avatar_url||null}).select('*').single();if(created.error)throw created.error;d=created.data||{};}
 const cs=await Promise.all([db.from('community_follows').select('id',{count:'exact',head:true}).eq('following_id',state.user.id),db.from('community_follows').select('id',{count:'exact',head:true}).eq('follower_id',state.user.id)]);
 const f=cs[0].count||0,g=cs[1].count||0,av=p.avatar_url?'<img src="'+esc(p.avatar_url)+'">':esc(initials(p.full_name));
 const links=[['instagram_url','Instagram'],['facebook_url','Facebook'],['tiktok_url','TikTok'],['youtube_url','YouTube'],['website_url','Website']].filter(x=>{const v=d[x[0]]||'';return v.indexOf('https://')===0||v.indexOf('http://')===0;});
 $('screen').innerHTML='<div class="page-head"><h2>'+t('account.profile')+'</h2><p>'+t('account.settingsDescription')+'</p></div>'+
 '<section class="profile-hero-card"><div class="profile-hero-top"><div class="profile-avatar-large">'+av+'</div><div class="profile-identity"><span class="profile-eyebrow">IGA KEEN PROFILE</span><h2>'+esc(p.full_name||'IG User')+'</h2><p>'+esc(p.phone||'')+'</p><small>'+esc(state.user.email||'')+'</small></div><button class="profile-edit-icon" onclick="App.openEditProfile()">✎</button></div><p class="profile-bio">'+esc(d.bio||t('profile.bioPrompt'))+'</p><div class="profile-stats"><div class="profile-stat-clickable" role="button" tabindex="0" onclick="App.openFollowers()" onkeydown="if(event.keyCode===13||event.keyCode===32)App.openFollowers()"><strong>'+f+'</strong><span>'+t('account.followers')+'</span></div><div class="profile-stat-clickable" role="button" tabindex="0" onclick="App.openFollowing()" onkeydown="if(event.keyCode===13||event.keyCode===32)App.openFollowing()"><strong>'+g+'</strong><span>'+t('account.following')+'</span></div><div><strong>'+(state.role==='admin'?'Admin':state.role==='driver'?'Driver':'Customer')+'</strong><span>'+t('account.accountType')+'</span></div></div><button class="btn btn-primary btn-block" onclick="App.openEditProfile()">'+t('account.editProfile')+'</button></section>'+
 '<section class="profile-section-card"><div class="profile-section-heading"><h3>'+t('account.socialLinks')+'</h3></div>'+(links.length?'<div class="profile-social-links">'+links.map(x=>'<a href="'+esc(d[x[0]])+'" target="_blank" rel="noopener noreferrer">'+x[1]+' ↗</a>').join('')+'</div>':'<p class="profile-muted">'+t('account.noLinks')+'</p>')+'</section>'+
 '<section class="profile-section-card"><div class="profile-section-heading"><h3>'+t('account.settingsTitle')+'</h3></div><div class="profile-setting-row"><div class="profile-setting-copy"><strong>'+t('account.language')+'</strong><p>'+t('account.chooseLanguage')+'</p></div><select onchange="App.setLanguage(this.value)"><option value="so" '+(state.lang==='so'?'selected':'')+'>Soomaali</option><option value="en" '+(state.lang==='en'?'selected':'')+'>English</option><option value="ar" '+(state.lang==='ar'?'selected':'')+'>العربية</option></select></div><div class="profile-setting-row"><div class="profile-setting-copy"><strong>'+t('account.theme')+'</strong><p id="themeStatus">'+(state.theme==='dark'?t('account.enabled'):t('account.disabled'))+'</p></div><button id="themeSwitch" type="button" role="switch" aria-label="'+t('account.theme')+'" aria-pressed="'+(state.theme==='dark')+'" class="profile-switch '+(state.theme==='dark'?'on':'')+'" onclick="App.toggleTheme()"><span></span></button></div><div class="profile-setting-row"><div class="profile-setting-copy"><strong>'+t('account.password')+'</strong><p>'+t('account.changePassword')+'</p></div><button class="btn btn-sm btn-secondary" onclick="App.openUpdatePassword()">'+t('account.change')+'</button></div></section>'+
 '<button class="profile-logout" onclick="App.logout()">⇥ '+t('account.logoutFull')+'</button>';
}
function openEditProfile(){const p=state.profile||{};db.from('profile_public').select('*').eq('user_id',state.user.id).maybeSingle().then(({data,error})=>{if(error)throw error;const d=data||{};openModal('<div class="modal-head"><h3>'+t('account.editProfile')+'</h3><button class="modal-close" onclick="App.closeModal()">×</button></div><form onsubmit="App.saveProfile(event)" class="auth-form"><label class="field"><span>'+t('account.name')+'</span><input id="editName" required value="'+esc(p.full_name||'')+'"></label><label class="field"><span>'+t('account.phoneLabel')+'</span><input id="editPhone" value="'+esc(p.phone||'')+'"></label><label class="field"><span>'+t('account.avatar')+'</span><input type="file" id="editAvatar" accept="image/*"></label><label class="field"><span>'+t('account.bio')+'</span><textarea id="editBio" maxlength="300">'+esc(d.bio||'')+'</textarea></label><div class="profile-form-divider">'+t('account.socialMediaLinks')+'</div><label class="field"><span>'+t('account.instagram')+'</span><input type="url" id="editInstagram" value="'+esc(d.instagram_url||'')+'"></label><label class="field"><span>'+t('account.facebook')+'</span><input type="url" id="editFacebook" value="'+esc(d.facebook_url||'')+'"></label><label class="field"><span>'+t('account.tiktok')+'</span><input type="url" id="editTiktok" value="'+esc(d.tiktok_url||'')+'"></label><label class="field"><span>'+t('account.youtube')+'</span><input type="url" id="editYoutube" value="'+esc(d.youtube_url||'')+'"></label><label class="field"><span>'+t('account.website')+'</span><input type="url" id="editWebsite" value="'+esc(d.website_url||'')+'"></label><button class="btn btn-primary btn-block" type="submit">'+t('common.save')+'</button></form>');}).catch(err=>toast(friendlyError(err),'error'));}

async function saveProfile(e){e.preventDefault();if(!state.user?.id)return;showLoading();try{let avatar_url=state.profile?.avatar_url||null;const file=$('editAvatar').files[0];if(file)avatar_url=await uploadFile('avatars',state.user.id+'/avatar-'+Date.now()+'.'+file.name.split('.').pop(),file);const full_name=$('editName').value.trim(),phone=$('editPhone').value.trim();const fields={bio:$('editBio').value.trim(),instagram_url:$('editInstagram').value.trim(),facebook_url:$('editFacebook').value.trim(),tiktok_url:$('editTiktok').value.trim(),youtube_url:$('editYoutube').value.trim(),website_url:$('editWebsite').value.trim()};for(const v of Object.values(fields))if(v&&v.indexOf('https://')!==0&&v.indexOf('http://')!==0)throw new Error(t('account.invalidLinks'));const a=await db.from('profiles').update({full_name,phone,avatar_url}).eq('id',state.user.id);if(a.error)throw a.error;const b=await db.from('profile_public').upsert({user_id:state.user.id,display_name:full_name,avatar_url,...fields},{onConflict:'user_id'});if(b.error)throw b.error;closeModal();await loadProfile();await renderAccount();toast(t('account.saved'),'success');}catch(err){toast(friendlyError(err),'error');}finally{showLoading(false);}}

/* Public social profile */

async function renderProfileView(userId){
 if(!userId){toast('Akoonka lama helin.','error');return navigate('community');}
 try{
  const r=await Promise.all([
   db.from('profile_public').select('*').eq('user_id',userId).maybeSingle(),
   db.from('community_posts').select('*').eq('user_id',userId).order('created_at',{ascending:false}).limit(20),
   db.from('community_follows').select('id',{count:'exact',head:true}).eq('following_id',userId),
   db.from('community_follows').select('id',{count:'exact',head:true}).eq('follower_id',userId),
   db.from('community_follows').select('id').eq('follower_id',state.user.id).eq('following_id',userId).maybeSingle()
  ]);
  const p=r[0].data,posts=r[1].data||[],followers=r[2].count||0,following=r[3].count||0,followed=!!r[4].data;
  if(r[0].error)throw r[0].error;if(!p)throw new Error('Profile not found');
  const own=userId===state.user.id;
  const links=[['instagram_url','Instagram'],['facebook_url','Facebook'],['tiktok_url','TikTok'],['youtube_url','YouTube'],['website_url','Website']].filter(x=>{const v=p[x[0]]||'';return v.indexOf('https://')===0||v.indexOf('http://')===0;});
  $('screen').innerHTML='<button class="link-btn" style="text-align:left;padding:0;margin-bottom:12px" onclick="App.navigate(\''+(state.profileReturnScreen||'community')+'\')">← '+t('common.back')+'</button>'+
   '<section class="profile-hero-card"><div class="profile-hero-top"><div class="profile-avatar-large">'+(p.avatar_url?'<img src="'+esc(p.avatar_url)+'">':esc(initials(p.display_name)))+'</div><div class="profile-identity"><span class="profile-eyebrow">IGA KEEN MEMBER</span><h2>'+esc(p.display_name||'IG User')+'</h2><p>Member</p></div></div><p class="profile-bio">'+esc(p.bio||t('profile.bioEmpty'))+'</p><div class="profile-stats"><div><strong>'+followers+'</strong><span>Followers</span></div><div><strong>'+following+'</strong><span>Following</span></div><div><strong>'+posts.length+'</strong><span>Posts</span></div></div>'+
   (own?'':'<div class="profile-action-row" style="display:flex;align-items:center;gap:10px;margin-top:14px"><button class="btn btn-primary" style="flex:1" onclick="App.toggleFollow(\''+userId+'\')">'+(followed?'Following · Ka noqo':'Follow')+'</button><button type="button" class="profile-message-icon" aria-label="Message" title="Message" onclick="App.openDirectChat(\''+userId+'\')" style="width:46px;height:46px;flex:0 0 46px;border:1px solid var(--border);border-radius:14px;background:var(--surface);color:var(--text);display:grid;place-items:center;cursor:pointer"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z"/></svg></button></div>')+'</section>'+
   (links.length?'<section class="profile-section-card"><div class="profile-section-heading"><h3>Social links</h3></div><div class="profile-social-links">'+links.map(x=>'<a href="'+esc(p[x[0]])+'" target="_blank" rel="noopener noreferrer">'+x[1]+' ↗</a>').join('')+'</div></section>':'')+
   '<div class="section-row"><h3>Posts</h3></div>'+(posts.length?posts.map(x=>'<div class="card"><p class="post-body">'+esc(x.body||'')+'</p><p class="card-sub">'+fmtDate(x.created_at)+'</p></div>').join(''):emptyBox('◎',t('common.empty'),'Ma jiraan posts.'));
 }catch(err){toast(friendlyError(err),'error');}
}
