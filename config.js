// Kış Dilek Ağacı · HSD Türkiye — ayarlar (index.html ve admin.html ikisi de bunu okur)
window.KDA_CONFIG = {
  // Supabase > Project Settings > API  (okul ağacından AYRI bir proje kullanın)
  SUPABASE_URL: '',
  SUPABASE_ANON_KEY: '',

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
    privacy: 'Notun anonim olarak saklanır. Sosyal medyada yalnızca aşağıdaki kutuyu işaretlersen paylaşılır.',
    topperScale: 1.7,                       // tepedeki logo rozetinin büyüklüğü
    designs: ['kure', 'polaroid', 'etiket', 'yildiz'],   // kart tasarımları (bilet yok)
    cardLogo: 'card-logo-white.png',          // kartların altındaki HSD logosu
    music: true,                              // ses tuşu + müzik kutusu Jingle Bells
    toys: true,                               // ağacın etrafında dönen tren ve topaç
    shareConsent: true,                       // not ekranında paylaşım onayı kutusu
    consentText: 'Notumun HSD Türkiye sosyal medya gönderilerinde adım olmadan paylaşılmasına onay veriyorum. (İsteğe bağlı)',
    kvkkText: 'Kış Dilek Ağacı\'na yazdığın not; adın, e-postan veya telefon numaran gibi bilgiler istenmeden anonim olarak saklanır.\n\nNotun etkinliğin yürütülmesi amacıyla kullanılır. Paylaşım onayını işaretlersen, notun HSD Türkiye\'nin sosyal medya gönderilerinde isimsiz olarak yer alabilir. İşaretlemezsen notun sosyal medyada paylaşılmaz.\n\nNotlar etkinlik sona erdikten sonra en fazla [SAKLAMA SÜRESİ] saklanır, ardından silinir. Lütfen notuna adın, telefonun gibi kişisel bilgiler yazma.\n\nOnayını geri çekmek ya da notunun silinmesini istemek için süs kodunla birlikte [İLETİŞİM E-POSTASI] adresine yazabilirsin.',
    doneText: 'Notun ağaçta. Yeni yılda belki birine ilham olur.'
  }
};
