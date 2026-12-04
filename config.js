// Kış Dilek Ağacı · HSD Türkiye — ayarlar (index.html ve admin.html ikisi de bunu okur)
window.KDA_CONFIG = {
  // Supabase > Project Settings > API  (okul ağacından AYRI bir proje kullanın)
  SUPABASE_URL: 'https://kdmtmbmxvxrjoeudodgr.supabase.co/rest/v1/',
  SUPABASE_ANON_KEY: 'sb_publishable_R6WHGHtAMPyJsLBqKfk0Lg_GhPSq-Bc',

  MAX_PER_DEVICE: 1,          // kişi başı 1 süs; not sonradan güncellenebilir

  // Ortak hedef ve ışık yakma anı: yılbaşı gecesi
  GOAL: 1000,
  LIGHT_AT: '2027-01-01T00:00:00+03:00',      // gece yarısı "Işıkları yak" tuşu açılır
  FULL_LIGHT_AT: '2027-01-01T01:00:00+03:00', // en geç 01:00'de ağacın tamamı yanar
  PRESS_GOAL: 300,
  PRESSES_PER_DEVICE: 10,

  THEME: {
    title: 'Kış Dilek Ağacı',
    subtitle: 'Dileğini ya da 2027 hedefini yaz, ağaca as.',
    logo: 'logo.png',
    backgrounds: [
      { id: 'gunduz', name: 'Gündüz', src: 'bg-gunduz.jpg', blur: 3, dark: .22 },
      { id: 'gece',   name: 'Gece',   src: 'bg-gece.jpg',   blur: 2.5, dark: .12 }
    ],
    nightFrom: 16, nightTo: 8,
    org: 'HSD Türkiye · Yeni Yıl',
    orgShort: 'HSD',
    place: 'HSD Türkiye',
    ticketTitle: ['YENİ YIL', 'BİLETİ'],
    privacy: 'Notun ağaçta isimsiz görünür. Ad ve üniversite/kulüp bilgilerini yalnızca HSD Türkiye ekibi görür.',
    topperScale: 1.7,                       // tepedeki logo rozetinin büyüklüğü
    designs: ['kure', 'polaroid', 'etiket', 'yildiz'],   // kart tasarımları (bilet yok)
    cardLogo: 'card-logo-white.png',          // kartların altındaki HSD logosu
    identity: {                               // katılımcı bilgileri (ağaçta görünmez, yalnızca yönetici sayfasında)
      title: 'Seni tanıyalım',
      note: 'Bu bilgiler ağaçta görünmez; yalnızca HSD Türkiye ekibi görür.',
      fields: [
        { id: 'name',   label: 'Ad Soyad',             required: true,  max: 80,  auto: 'name' },
        { id: 'org',    label: 'Üniversite / Kulüp',   required: true,  max: 100, auto: 'organization' },
        { id: 'leader', label: 'Bağlı olduğun kampüs elçisi ya da bölge lideri', required: false, max: 80 }
      ]
    },
    toys: true,                               // ağacın etrafında dönen tren ve topaç
    shareConsent: true,                       // not ekranında paylaşım onayı kutusu
    consentText: 'Notumun HSD Türkiye sosyal medya gönderilerinde paylaşılmasına onay veriyorum. (İsteğe bağlı)',
    kvkkText: 'Kış Dilek Ağacı\'na katılırken adın soyadın, üniversiten/kulübün, (isteğe bağlı) bağlı olduğun kampüs elçisi ya da bölge lideri ve yazdığın not kaydedilir.\n\nBu bilgiler katılımcıların HSD Türkiye içinde tanınması ve etkinliğin yürütülmesi amacıyla kullanılır. Ağaçta herkese yalnızca süsün görünür; adın ve notun gösterilmez.\n\nPaylaşım onayını işaretlersen notun HSD Türkiye\'nin sosyal medya gönderilerinde yer alabilir. \'Adım da yazılsın\' kutusunu da işaretlersen adın ve üniversiten/kulübün notunla birlikte yazılabilir; işaretlemezsen notun isimsiz paylaşılır.\n\nBilgilerin yalnızca HSD Türkiye ekibi tarafından görülür, üçüncü kişilerle paylaşılmaz ve etkinlik sona erdikten sonra en fazla 01.01.2027 saklanıp silinir.\n\nKVKK\'nın 11. maddesindeki haklarını kullanmak, onayını geri çekmek ya da bilgilerinin silinmesini istemek için süs kodunla birlikte muhammetalib571@gmail.com adresine yazabilirsin.',
    doneText: 'Notun ağaçta. Yeni yılda belki birine ilham olur.'
  }
};
