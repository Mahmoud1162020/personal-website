export type Pair = [string, string]
export const fields = {
  control: ['Automation','الأتمتة'],
  embedded: ['Embedded & IoT','الأنظمة المدمجة وإنترنت الأشياء'],
  apps: ['Apps','التطبيقات']
} satisfies Record<string, Pair>
export type Project = {
  path: string, field: keyof typeof fields, title: Pair, description: Pair, story: Pair,
  stack: string[], cover?: number, screen?: string, video?: string, extra?: string[], repo?: string
}

export const work: Project[] = [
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
    path:'motion', field:'embedded', title:['Multi-axis motor control','التحكم بمحركات متعددة المحاور'],
    description:['Coordinating stepper motors across several Raspberry Pi controllers.','تنسيق حركة المحركات الخطوية عبر عدة وحدات راسبيري باي.'],
    story:['I split the motion system across several Raspberry Pi 4 boards. A central board coordinates the sequence of moves, while the individual controllers handle their assigned motors. This separates the machine-wide sequence from the work of moving each axis.','وزّعت مهام التحكم بالحركة على عدة وحدات راسبيري باي 4. تنسّق وحدة مركزية تسلسل الحركات، وتتولى كل وحدة فرعية تشغيل المحركات المرتبطة بها. يفصل هذا الترتيب بين تسلسل عمل الماكينة والتحكم بحركة كل محور.'],
    stack:['Raspberry Pi 4','Stepper motors','Motion control'], cover:2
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
    path:'physicoplus', field:'apps', title:['PhysicoPlus','فيزيكو بلس'],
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
    path:'Prixmap', field:'apps', title:['Prixmap','بريكس ماب'],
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
    path:'BreadCounter', field:'control',title:['Bakery conveyor counter','عدّ الأرغفة على خط المخبز'],
    description:['Counting loaves as they come out of an industrial oven.','تتبّع الأرغفة وعدّها عند خروجها من الفرن الصناعي.'],
    story:['For a bakery line in Gaziantep, Türkiye, I used a camera above the conveyor and a Raspberry Pi 4 to track loaves as they left the oven. OpenCV handles the tracking and counting. A Cloud4RPi dashboard displays production data remotely.','استخدمت كاميرا فوق الناقل مع راسبيري باي 4 لتتبّع الأرغفة عند خروجها من الفرن في مخبز بمدينة غازي عنتاب التركية. تتولى مكتبة أوبن سي في التتبّع والعدّ، وتعرض لوحة متابعة سحابية بيانات الإنتاج عن بُعد.'],
    stack:['OpenCV','Python','Raspberry Pi 4'],video:'20210325_225832.mp4',extra:['20210325_224534.mp4','camera.mp4'],repo:'CounterUsingTkandOpenCv'
  },
  {
    path:'zainplast',field:'apps',title:['ZainPlast','زين بلاست'],
    description:['A company website for a plastic mould maker in Türkiye.','موقع لشركة متخصصة بتصنيع قوالب البلاستيك في تركيا.'],
    story:['I built the website for ZainPlast in Gaziantep to present the company’s plastic mould manufacturing work to prospective customers. I used PHP for the server-side pages and SQL for the data behind them.','صممت موقع زين بلاست في غازي عنتاب لعرض أعمال الشركة في مجال تصنيع قوالب البلاستيك للعملاء المحتملين. استخدمت لغة بي إتش بي لصفحات الخادم وإس كيو إل لإدارة البيانات.'],
    stack:['PHP','SQL','Web development'],screen:'zainPlast.png'
  },
  {
    path:'bassma', field:'apps', title:['Bassma Center POS','نظام نقاط البيع لمركز بصمة'],
    description:['An Arabic point-of-sale app for managing sales, stock and supplier payments.','تطبيق نقاط بيع بواجهة عربية لإدارة المبيعات والمخزون ودفعات المورّدين.'],
    story:['I built the checkout screen so staff can scan a barcode, check the available quantity and save a sales invoice. They can search past invoices and see who issued each one. On the purchasing side, staff can record partial payments against a supplier invoice and see the outstanding balance. I connected the React Native app to a Node.js and Express API backed by MongoDB.','صمّمت شاشة البيع ليتمكّن الموظف من مسح الباركود والتحقّق من الكمية المتوفرة وحفظ فاتورة البيع. ويمكنه البحث في الفواتير السابقة ومعرفة من أصدر كل فاتورة. وفي قسم المشتريات، يستطيع الموظف تسجيل دفعات جزئية على فاتورة المورّد ومتابعة الرصيد المتبقي. ربطت التطبيق بخادم يدير بيانات المبيعات والمخزون وحسابات المورّدين.'],
    stack:['React Native','Expo','Node.js','Express','MongoDB','Firebase'], cover:8
  }
]
