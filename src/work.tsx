export type Pair = [string, string]
export const fields = {
  ai: ['AI','الذكاء الاصطناعي'],
  control: ['Automation','الأتمتة'],
  embedded: ['Embedded & IoT','الأنظمة المدمجة وإنترنت الأشياء'],
  apps: ['Business apps','تطبيقات الأعمال'],
  platform: ['Platforms','المنصات'],
  web: ['Corporate websites','مواقع الشركات']
} satisfies Record<string, Pair>
export type Project = {
  path: string, field: keyof typeof fields, title: Pair, description: Pair, story: Pair,
  stack: string[], cover?: number, screen?: string, video?: string, extra?: string[], repo?: string, mark?: number, url?: string
}

const projects: Project[] = [
  {
    path:'fluting', field:'control', title:['Fluting machine retrofit','تحديث ماكينة تخديد الأسطوانات'],
    description:['Synchronizing a roller with a moving table to cut helical grooves.','مزامنة دوران الأسطوانة مع حركة الطاولة لقطع أخاديد حلزونية.'],
    story:['The operator enters the roll diameter, helix angle and groove density on a touchscreen. I programmed the PLC to use the table encoder as a reference for the servo. As the table advances, the roller turns in proportion to the distance travelled. After the return stroke, the controller indexes the roller for the next cut.','يُدخل المشغّل قطر الأسطوانة وزاوية الحلزون وكثافة الأخاديد من شاشة اللمس. برمجت المتحكم ليعتمد على قراءة إنكودر الطاولة في توجيه السيرفو، فتدور الأسطوانة بما يتناسب مع المسافة التي تقطعها الطاولة. وبعد شوط الرجوع تنتقل الأسطوانة إلى موضع الأخدود التالي.'],
    stack:['Delta PLC','HMI','Servo','Encoder'], cover:0
  },
  {
    path:'bottlechecker', field:'control', title:['Bottle inspection','فحص العبوات'],
    description:['A camera checks bottle size on a production line in Gaziantep, Türkiye.','كاميرا تفحص أحجام العبوات على خط إنتاج في غازي عنتاب بتركيا.'],
    story:['A bottle that is the wrong size needs to be identified before it continues down the line. I built a Python vision system on a Raspberry Pi 4 to check each bottle against the expected size and flag the ones to reject. The video shows the inspection in operation.','يحتاج خط الإنتاج إلى كشف العبوات ذات الحجم غير المطلوب قبل مواصلة سيرها. طوّرت نظام رؤية بلغة بايثون على راسبيري باي 4 لمقارنة حجم كل عبوة بالمقاس المطلوب وتحديد العبوات التي يجب استبعادها. يوضح الفيديو عمل النظام.'],
    stack:['Python','Raspberry Pi 4','Computer vision'], cover:1, video:'1.mp4', repo:'Bottle-size-checker'
  },
  {
    path:'motion', field:'control', title:['ZeroBeq industrial control','منظومة التحكم الصناعي ZeroBeq'],
    description:['Multi-axis motion, automated measurements and live monitoring in one operator interface.','التحكم بمحاور متعددة والقياس الآلي والمراقبة المباشرة من واجهة تشغيل واحدة.'],
    story:['I distributed motion control across Raspberry Pi boards. A central controller coordinates the sequence while individual boards drive the stepper motors. I also developed software for valve control and measurement cycles. The operator can follow pump and sensor states, check temperature charts and view a live camera feed.','وزّعت التحكم بالحركة على وحدات راسبيري باي. تنسّق وحدة مركزية تسلسل الحركات وتتولى الوحدات الفرعية تشغيل المحركات الخطوية. وطوّرت برمجيات للتحكم بالصمامات ودورات القياس. يستطيع المشغّل متابعة حالة المضخات والحساسات وقراءة مخططات الحرارة ومشاهدة بث الكاميرا.'],
    stack:['Raspberry Pi','Node.js','Socket.IO','React','Motion control'], cover:2
  },
  {
    path:'refrigeration', field:'embedded', title:['Connected refrigeration','التحكم بوحدات التبريد عن بُعد'],
    description:['Remote switching for 13 refrigeration units using ESP32 controllers.','تشغيل وإيقاف 13 وحدة تبريد عن بُعد باستخدام متحكمات ESP32.'],
    story:['I built an internet-connected control system for a group of 13 refrigeration units. An operator can select a particular unit and switch it on or off remotely. The ESP32 connects the software command to the equipment at the installation.','طوّرت نظام تحكم متصلاً بالإنترنت لمجموعة من 13 وحدة تبريد. يختار المشغّل الوحدة المطلوبة ويشغّلها أو يوقفها عن بُعد. يربط متحكم ESP32 بين أوامر البرنامج والمعدات في موقع التركيب.'],
    stack:['ESP32','IoT','Remote control'], cover:3
  },
  {
    path:'sorting', field:'control', title:['Bread shape inspection','فحص شكل الأرغفة'],
    description:['A camera checks each loaf’s shape and keeps separate counts for accepted and rejected bread.','تفحص الكاميرا شكل كل رغيف وتحسب عدد الأرغفة المقبولة والمرفوضة بشكل منفصل.'],
    story:['I built a vision application that finds the outline of each loaf in the camera feed. It checks how closely the outline resembles a circle and compares the length and width against adjustable limits. The tracker follows each loaf across frames so the operator can see separate running totals for both groups.','طوّرت تطبيق رؤية حاسوبية يحدّد محيط كل رغيف في صور الكاميرا. يقيس البرنامج مدى استدارة الرغيف ويقارن نسبة طوله إلى عرضه بحدود يضبطها المشغّل. ثم يتتبّع كل رغيف عبر الصور المتتالية ويعرض عدّادين منفصلين للأرغفة المقبولة والمرفوضة.'],
    stack:['Python','OpenCV','NumPy'], cover:4
  },
  {
    path:'physicoplus', field:'platform', title:['PhysicoPlus','فيزيكو بلس'],
    description:['A mobile workspace for physiotherapists to build exercise programs and share them with patients.','تطبيق يساعد أخصائيي العلاج الطبيعي على إعداد برامج التمارين ومشاركتها مع المرضى.'],
    story:['I built the mobile app around a therapist’s workflow. Practitioners can search a library of exercise videos, select exercises for a program and send the patient a link. The interface supports English and French, and administrators can manage videos, audio and subtitles from the app.','صممت التطبيق ليتناسب مع عمل أخصائي العلاج الطبيعي. يبحث الأخصائي في مكتبة فيديوهات التمارين ويختار التمارين المناسبة للبرنامج ثم يرسل رابطاً إلى المريض. يدعم التطبيق الإنكليزية والفرنسية، ويتيح للمشرفين إدارة الفيديو والصوت والترجمة النصية.'],
    stack:['React Native','Expo','TypeScript'], cover:5
  },
  {
    path:'hadeed', field:'apps', title:['Hadeed fabric inventory','حديد لإدارة مخزون الأقمشة'],
    description:['An offline desktop app for tracking fabric across multiple warehouses.','تطبيق سطح مكتب لإدارة مخزون الأقمشة في عدة مخازن دون اتصال بالإنترنت.'],
    story:['I designed the stock entry and dispatch screens around a barcode reader. Staff scan a label to find a fabric, record the quantity and move straight to the next roll. The app prints barcode labels and stores inventory records locally in SQLite, so the shop can keep working offline.','صممت شاشات الإدخال والإخراج لتعمل مع قارئ الباركود. يمسح الموظف الملصق لتحديد صنف القماش ويسجّل الكمية ثم ينتقل مباشرة إلى اللفة التالية. يطبع التطبيق ملصقات الباركود ويحفظ سجلات المخزون محلياً في قاعدة بيانات SQLite ليستمر العمل دون إنترنت.'],
    stack:['Electron','React','TypeScript','SQLite'], cover:6
  },
  {
    path:'caseflow', field:'apps', title:['CaseFlow property management','كيس فلو لإدارة العقارات'],
    description:['A desktop application for managing properties, rentals, client accounts and transactions.','تطبيق سطح مكتب لإدارة العقارات والإيجارات وحسابات العملاء والمعاملات.'],
    story:['I brought property records, rental agreements and client accounts together in one desktop app with an Arabic interface. The reports show which properties are available, rented or sold. Monthly charts help the office compare activity across the year.','جمعت سجلات العقارات والإيجارات وحسابات العملاء في تطبيق سطح مكتب بواجهة عربية. تعرض التقارير العقارات المتاحة والمؤجرة والمباعة، وتساعد الرسوم البيانية الشهرية المكتب على مقارنة النشاط على مدار السنة.'],
    stack:['Electron','React','TypeScript','MUI'], cover:7
  },
  {
    path:'Prixmap', field:'platform', title:['Prixmap','بريكس ماب'],
    description:['A shopping app with maps and a virtual eyewear fitting room.','تطبيق للتسوق يعرض المتاجر على الخريطة ويتيح تجربة النظارات افتراضياً.'],
    story:['I built this progressive web app for bioTRIX in France. Shop owners can manage products and orders. Shoppers can explore stores on a map, try on glasses using their camera and pay through Stripe. The app also keeps selected pages available offline.','طوّرت تطبيق ويب تقدّمياً لشركة بايوتريكس في فرنسا. يدير أصحاب المتاجر المنتجات والطلبات، ويستطيع المتسوقون استكشاف المتاجر على الخريطة وتجربة النظارات بالكاميرا والدفع عبر سترايب. تظل بعض الصفحات متاحة دون اتصال بالإنترنت.'],
    stack:['React','Node.js','MongoDB','MediaPipe'], screen:'prixmap-desktop.png',extra:['prixmap-mobile.png']
  },
  {
    path:'pharmacy', field:'apps', title:['AlMouaffaq Pharmacy','صيدلية الموفّق'],
    description:['A mobile pharmacy app that reads barcodes with the phone camera.','تطبيق لإدارة الصيدلية يقرأ الباركود بكاميرا الهاتف.'],
    story:['I developed this mobile app for a pharmacy in Iraq. The staff can scan a barcode directly with their phone camera to look up an item. The React Native interface connects to a Firebase real-time database so the team works from shared records.','طوّرت هذا التطبيق لصيدلية في العراق ليتمكن العاملون من مسح الباركود بكاميرا الهاتف والبحث عن الصنف مباشرةً. ربطت الواجهة بقاعدة بيانات فايربيس الآنية ليعمل الفريق على سجلات مشتركة.'],
    stack:['React Native','Firebase','Barcode scanning'], screen:'almouaffaqPharmacy.jpeg',extra:['almouaffaqPharmacy-3.jpeg','almouaffqPharmacy-2.jpeg']
  },
  {
    path:'BreadCounter', field:'embedded',title:['Bakery conveyor counter','عدّ الأرغفة على خط المخبز'],
    description:['Counting loaves as they come out of an industrial oven.','تتبّع الأرغفة وعدّها عند خروجها من الفرن الصناعي.'],
    story:['For a bakery line in Gaziantep, Türkiye, I used a camera above the conveyor and a Raspberry Pi 4 to track loaves as they left the oven. OpenCV handles the tracking and counting. A Cloud4RPi dashboard displays production data remotely.','استخدمت كاميرا فوق الناقل مع راسبيري باي 4 لتتبّع الأرغفة عند خروجها من الفرن في مخبز بمدينة غازي عنتاب التركية. تتولى مكتبة أوبن سي في التتبّع والعدّ، وتعرض لوحة متابعة سحابية بيانات الإنتاج عن بُعد.'],
    stack:['OpenCV','Python','Raspberry Pi 4'],video:'20210325_225832.mp4',extra:['20210325_224534.mp4','camera.mp4'],repo:'CounterUsingTkandOpenCv'
  },
  {
    path:'zainplast',field:'web',title:['ZainPlast','زين بلاست'],
    description:['A company website for a plastic mould maker in Türkiye.','موقع لشركة متخصصة بتصنيع قوالب البلاستيك في تركيا.'],
    story:['I built the website for ZainPlast in Gaziantep to present the company’s plastic mould manufacturing work to prospective customers. I used PHP for the server-side pages and SQL for the data behind them.','صممت موقع زين بلاست في غازي عنتاب لعرض أعمال الشركة في مجال تصنيع قوالب البلاستيك للعملاء المحتملين. استخدمت لغة بي إتش بي لصفحات الخادم وإس كيو إل لإدارة البيانات.'],
    stack:['PHP','SQL','Web development'],screen:'zainPlast.png'
  },
  {
    path:'bassma', field:'apps', title:['Bassma Center POS','نظام نقاط البيع لمركز بصمة'],
    description:['An Arabic point-of-sale app for managing sales, stock and supplier payments.','تطبيق نقاط بيع بواجهة عربية لإدارة المبيعات والمخزون ودفعات المورّدين.'],
    story:['I built the checkout screen so staff can scan a barcode, check the available quantity and save a sales invoice. They can search past invoices and see who issued each one. On the purchasing side, staff can record partial payments against a supplier invoice and see the outstanding balance. I connected the React Native app to a Node.js and Express API backed by MongoDB.','صمّمت شاشة البيع ليتمكّن الموظف من مسح الباركود والتحقّق من الكمية المتوفرة وحفظ فاتورة البيع. ويمكنه البحث في الفواتير السابقة ومعرفة من أصدر كل فاتورة. وفي قسم المشتريات، يستطيع الموظف تسجيل دفعات جزئية على فاتورة المورّد ومتابعة الرصيد المتبقي. ربطت التطبيق بخادم يدير بيانات المبيعات والمخزون وحسابات المورّدين.'],
    stack:['React Native','Expo','Node.js','Express','MongoDB','Firebase'], cover:8
  },
  {
    path:'accounting-ai', field:'ai', title:["AI accounting assistant","المساعد المحاسبي الذكي"],
    description:["A question and answer service for invoices, supplier records and outstanding balances.","خدمة للإجابة عن أسئلة تخص الفواتير وسجلات المورّدين والديون المستحقة."],
    story:["I built an API that takes a question such as “Which suppliers do I still owe?” and retrieves a limited set of records for the user. It passes those records and the conversation history to a language model. The backend supports Groq or a local model through Ollama.","طوّرت واجهة برمجية تستقبل سؤالاً مثل «من هم المورّدون الذين ما زلت مديناً لهم؟» وتسترجع مجموعة محدودة من سجلات المستخدم. تُرسل الخدمة السجلات وسياق المحادثة إلى نموذج لغوي عبر Groq أو إلى نموذج محلي يعمل بواسطة Ollama."],
    stack:["Node.js","MongoDB","Groq","Ollama"], cover:9
  },
  {
    path:'stylist', field:'ai', title:["AI fashion assistant","مساعد تنسيق الأزياء"],
    description:["Outfit suggestions drawn from a retailer’s own product catalogue.","اقتراح إطلالات من قطع الملابس الموجودة في كتالوج المتجر."],
    story:["A shopper describes an outfit in everyday language. I built a service that extracts preferences from the request and combines items from the catalogue. The prototype supports vector search with FashionSigLIP and can fall back to product filters when the vector index is unavailable.","يصف المتسوّق الإطلالة التي يريدها بكلماته. طوّرت خدمة تستخلص تفضيلاته وتنسّق قطعاً من كتالوج المتجر. يدعم النموذج الأولي البحث المتجهي باستخدام FashionSigLIP ويعود إلى تصفية المنتجات حسب خصائصها عند غياب الفهرس المتجهي."],
    stack:["FastAPI","Python","MongoDB","FashionSigLIP"], cover:10
  },
  {
    path:'hallflow', field:'platform', title:["HallFlow · Qaat Iraq","قاعات العراق"],
    description:["Venue discovery and booking for customers, with a calendar and financial records for hall owners.","البحث عن قاعات المناسبات وحجزها مع تقويم وسجل مالي لأصحاب القاعات."],
    story:["I built a search experience that lets families compare halls by city, occasion, capacity and price before requesting a date. The owner can review the request, check the calendar, manage the contract and track deposits and the remaining balance for that event.","طوّرت واجهة تتيح للعائلات مقارنة القاعات حسب المدينة ونوع المناسبة والسعة والسعر قبل طلب موعد. يراجع صاحب القاعة الطلب والتقويم، ويدير العقد ويتابع العربون والمبلغ المتبقي لكل مناسبة."],
    stack:["React","TypeScript","Express","MongoDB"], cover:11
  },
  {
    path:'storefront', field:'platform', title:["E-commerce & order management","التجارة الإلكترونية وإدارة الطلبات"],
    description:["An Arabic storefront and an admin dashboard for managing the catalogue and customer orders.","متجر عربي ولوحة تحكم لإدارة الكتالوج وطلبات الزبائن."],
    story:["I connected a right-to-left shopping interface to an order management API. Customers can browse categories, save favourites and place orders. Staff can update product images, organise categories and review incoming orders from the dashboard.","ربطت واجهة تسوّق عربية بخدمة لإدارة الطلبات. يتصفّح الزبون الأصناف ويحفظ المنتجات المفضّلة ويقدّم طلبه. ويستطيع فريق المتجر تحديث الصور وترتيب الأقسام ومراجعة الطلبات من لوحة التحكم."],
    stack:["React","TypeScript","Express","Amazon S3"], cover:12
  },
  {
    path:'debts', field:'apps', title:["Debt & payment tracking","إدارة الديون والدفعات"],
    description:["A mobile ledger for shop owners who sell on credit and collect payments in instalments.","دفتر حسابات على الموبايل لأصحاب المتاجر الذين يبيعون بالآجل ويتسلّمون الدفعات على مراحل."],
    story:["I built separate views for customer debts and supplier accounts. Staff can review what each customer owes and record payments. The backend also supports WhatsApp reminders so the shop can follow up on outstanding balances.","فصلت بين ديون الزبائن وحسابات المورّدين في التطبيق. يراجع الموظف المبلغ المستحق على كل زبون ويسجّل الدفعات. ويدعم الخادم إرسال تذكيرات عبر واتساب لمتابعة الأرصدة المتبقية."],
    stack:["React Native","Node.js","MongoDB","WhatsApp"], cover:13
  },
  {
    path:'zarf', field:'platform', title:["Zarf · Contacts & maps","ظرف لإدارة جهات الاتصال"],
    description:["A map, calendar and contact list for teams planning field visits.","خريطة وتقويم وسجل لجهات الاتصال لمساعدة الفرق على تخطيط الزيارات الميدانية."],
    story:["I connected spreadsheet imports with a searchable contacts view, a map and an agenda. A team can import a CSV file, review locations on the map and plan visits using the calendar.","ربطت استيراد جداول البيانات بسجل جهات الاتصال والخريطة والتقويم. يستطيع الفريق استيراد ملف CSV ومراجعة مواقع جهات الاتصال على الخريطة وتخطيط الزيارات باستخدام التقويم."],
    stack:["React","Redux","CSV","Maps"], cover:14
  },
  {
    path:'almajd', field:'web', title:["Al Majd Medical","مكتب المجد الدوائي العلمي"],
    description:["A company profile and product catalogue for a pharmaceutical office.","موقع تعريفي وكتالوج منتجات لمكتب دوائي علمي."],
    story:["I organised the homepage around the office and its products. Visitors can move from the company introduction to the catalogue or go directly to the contact page for enquiries.","نظّمت الصفحة الرئيسية حول المكتب ومنتجاته، مع مسار واضح للانتقال من نبذة المكتب إلى الكتالوج أو صفحة التواصل للاستفسار عن منتج."],
    stack:["Next.js","React"], mark:0
  },
  {
    path:'jood', field:'web', title:["Jood Al Makarem","جود المكارم"],
    description:["An Arabic website for a trading company serving agriculture and livestock businesses.","موقع عربي لشركة تجارة عامة تخدم قطاعي الزراعة والثروة الحيوانية."],
    story:["I combined a video introduction with information about the company’s work. The contact section gives potential partners a direct route to the team in Mosul.","جمعت بين مقدمة بالفيديو وشرح نشاط الشركة، وأضفت قسماً يتيح للشركاء المحتملين التواصل مباشرةً مع فريقها في الموصل."],
    stack:["React","TypeScript","Vite"], mark:1
  },
  {
    path:'samaa', field:'web', title:["Samaa Ninawa","سماء نينوى"],
    description:["An Arabic company website for an Iraqi animal feed supplier.","موقع عربي لشركة عراقية متخصصة في تجارة الأعلاف الحيوانية."],
    story:["I structured the site around the needs of poultry and livestock producers. It explains the company’s feed business and makes it easy for buyers to find the Mosul office and contact the team.","رتّبت محتوى الموقع وفق احتياجات مربّي الدواجن والمواشي. يشرح الموقع نشاط الشركة في تجارة الأعلاف ويتيح للمشترين الوصول إلى عنوان مكتب الموصل ووسائل التواصل معه."],
    stack:["React","TypeScript","Vite"], mark:2
  },
  {
    path:'rimah', field:'web', title:["Rimah Al Mosul","رماح الموصل"],
    description:["A multilingual website for a general trading and electrical products company.","موقع متعدد اللغات لشركة متخصصة بالتجارة العامة والمنتجات الكهربائية."],
    story:["I connected the company profile with a browsable shop. Visitors can switch languages, explore electrical products and reach the sales team through the contact page.","ربطت نبذة الشركة بمتجر يمكن تصفّحه بعدة لغات. يتعرّف الزائر على المنتجات الكهربائية ثم ينتقل إلى صفحة التواصل للاستفسار من فريق المبيعات."],
    stack:["Next.js","React","i18n"], mark:3, url:'https://rimahalmosul.com/'
  },
  {
    path:'ashursoft', field:'web', title:["AshurSoft","آشور سوفت"],
    description:["A service website for a software and automation company in Mosul.","موقع لخدمات شركة برمجيات وأتمتة في الموصل."],
    story:["I organised the site by the business problems the team tackles, from document processing to machine vision. I also added search metadata and a sitemap to help customers find the relevant services.","رتّبت الخدمات بحسب احتياجات الشركات، من معالجة المستندات إلى الرؤية الحاسوبية. وأضفت أوصافاً لمحركات البحث وخريطة للموقع لتسهيل الوصول إلى الخدمات المناسبة."],
    stack:["React","TypeScript","SEO"], mark:4
  }
]
const order = ["motion","accounting-ai","hallflow","fluting","stylist","sorting","bottlechecker","refrigeration","BreadCounter","physicoplus","storefront","zarf","Prixmap","debts","bassma","caseflow","hadeed","pharmacy","almajd","jood","samaa","rimah","ashursoft","zainplast"]
export const work = projects.sort((a,b)=>order.indexOf(a.path)-order.indexOf(b.path))
