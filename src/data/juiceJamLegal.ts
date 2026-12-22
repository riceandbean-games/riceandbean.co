import { legalOperator, supportEmail, type LegalCopy } from "@/config/bullBounceLegal";
import type { Language } from "@/config/languages";

type Documents = Pick<LegalCopy, "privacy" | "terms">;
const contact = [{ label: supportEmail, href: `mailto:${supportEmail}` }];
const providers = [
  { label: "GitHub", href: "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" },
  { label: "Google", href: "https://policies.google.com/privacy" },
];

export const juiceJamCopy: Record<Language, Documents> = {
  en: {
    privacy: {
      summary: "How Juice Jam 3D for Android saves your game and how we handle email and visits to this website. Effective 22 December 2026.",
      sections: [
        { heading: "Who is responsible", paragraphs: [`${legalOperator} publishes Juice Jam 3D under the Rice & Bean name and is the data controller for information we handle. For privacy questions or requests, email ${supportEmail}.`], links: contact },
        { heading: "What stays on your device", paragraphs: [
          "The game saves your current level, completed levels, tutorials, claimed rewards and chests, coins, continue tickets, boosters, factory choices and sound, music and vibration settings. It uses these records to resume play, apply your choices and avoid granting a reward twice. It can read progress from an earlier local save.",
          "You play without a Rice & Bean account. The game does not send your save to us or offer cloud saves. This version has no ads, real-money purchases or integrated advertising, gameplay analytics or crash reporting services. We do not sell your game data or share your local progress with third parties.",
        ] },
        { heading: "Storage, security and deletion", paragraphs: [
          "The game keeps a save and a recovery copy in app storage. A corruption check helps detect damaged files. The game does not encrypt those files itself. Keep your device locked to protect access.",
          "Your local save remains until it is replaced or removed. To erase it, open Android Settings, find Juice Jam 3D under Apps, then clear its storage. Uninstalling also removes the local installation. You may lose progress and items. Device backup or transfer settings may restore a copy. We cannot recover or erase a save remotely.",
        ] },
        { heading: "External links, email and service providers", paragraphs: [
          "Opening a legal link takes you to this site in your browser. GitHub Pages records visitor IP addresses for security. If you choose to email us, we receive your address, message and any attachments through Gmail. We use these to answer your request and keep correspondence only as long as needed for that purpose or legal obligations. Clearing game storage does not delete emails.",
          "Google provides Gmail and Google Play. GitHub hosts the website. These providers may process data outside your country and apply their own privacy and retention rules. Your use of Google Play, Android backup and the website is separate from the local game save.",
        ], links: providers },
        { heading: "Your choices and children’s privacy", paragraphs: [
          "Depending on where you live, you may request access, correction, deletion or restriction, object to processing, request a copy or complain to a data protection authority. Contact us about records we control. We use support details to respond to you and meet legal obligations where applicable.",
          "Children do not need to submit contact details to play. Parents or guardians concerned about information a child has sent us can contact us to request a review and deletion where applicable.",
        ], links: contact },
        { heading: "Changes", paragraphs: ["We will update the effective date here if our practices change and provide any further notice or choices required by law."] },
      ],
    },
    terms: {
      summary: `These terms cover Juice Jam 3D for Android, published by ${legalOperator} under the Rice & Bean name. Effective 22 December 2026.`,
      sections: [
        { heading: "Playing the game", paragraphs: ["You may install and play the game for personal, non-commercial use on compatible devices. Follow applicable laws and Google Play terms. If you need a parent’s or guardian’s permission, obtain it before playing."] },
        { heading: "Coins, rewards and items", paragraphs: ["You can earn coins through play and spend them on boosters and factory themes. Tickets let you continue an eligible attempt. Coins, tickets, boosters, rewards and cosmetics are for use in the game only. They have no cash value and cannot be transferred or redeemed for money. This version has no real-money purchases.", "Progress and items are saved locally. Clearing storage, reinstalling or changing devices may result in loss of progress and items. There is no Rice & Bean account or cross-device restoration service."] },
        { heading: "Ownership and fair use", paragraphs: ["The publisher and its licensors retain their rights to the game, artwork, music, sound and code. Do not distribute unauthorised copies, manipulate balances for fraud or interfere with other people’s devices. This does not restrict uses permitted by law."] },
        { heading: "Updates and availability", paragraphs: ["We may update the game to fix defects, maintain compatibility or change content. Availability and compatibility can vary by device and Android version. We cannot guarantee uninterrupted availability or recovery of a lost local save."] },
        { heading: "Consumer rights and changes", paragraphs: ["Nothing here limits rights, remedies or liability that cannot lawfully be limited. We will publish changes on this page with a new effective date and give notice where required."] },
        { heading: "Contact", paragraphs: ["For help with Juice Jam 3D or questions about these terms, email Rice & Bean."], links: contact },
      ],
    },
  },
  tr: {
    privacy: {
      summary: "Juice Jam 3D’nin Android sürümünde oyun kaydınızın nasıl tutulduğunu, e-postaları ve site ziyaretlerini nasıl ele aldığımızı açıklıyoruz. Yürürlük tarihi 22 Aralık 2026.",
      sections: [
        { heading: "Veri sorumlusu", paragraphs: [`Juice Jam 3D’yi Rice & Bean adıyla yayımlayan ${legalOperator}, işlediğimiz bilgiler için veri sorumlusudur. Gizlilikle ilgili sorularınızı ve taleplerinizi ${supportEmail} adresine iletebilirsiniz.`], links: contact },
        { heading: "Cihazınızda kalan bilgiler", paragraphs: [
          "Oyun bulunduğunuz ve tamamladığınız bölümleri, öğretici adımları, aldığınız ödülleri, açtığınız sandıkları, jetonları, devam biletlerini, yardımcıları, fabrika seçimlerinizi ve ses, müzik, titreşim ayarlarınızı saklar. Böylece kaldığınız yerden devam edebilir, tercihlerinizi koruyabilir ve aynı ödülün iki kez verilmesini önleyebilirsiniz. Oyun eski bir yerel kayıttan ilerleme bilgilerini okuyabilir.",
          "Rice & Bean hesabı açmanız gerekmez. Oyun kaydınızı bize göndermez ve bulut kaydı sunmaz. Bu sürümde reklam, gerçek parayla satın alma, reklam hizmeti, oyun analitiği veya çökme raporlama hizmeti bulunmaz. Oyun verilerinizi satmayız ve yerel ilerlemenizi üçüncü taraflarla paylaşmayız.",
        ] },
        { heading: "Saklama, güvenlik ve silme", paragraphs: [
          "Oyun, uygulama depolama alanında kayıt dosyası ve kurtarma kopyası tutar. Dosya bütünlüğünü kontrol eder ancak dosyaları kendisi şifrelemez. Erişimi korumak için cihaz kilidi kullanın.",
          "Yerel kayıt değiştirilene veya silinene kadar saklanır. Silmek için Android ayarlarında Uygulamalar bölümünden Juice Jam 3D’yi seçip depolama alanını temizleyin. Oyunu kaldırmak da yerel kaydı siler. İlerlemenizi ve eşyalarınızı kaybedebilirsiniz. Cihaz yedekleme veya taşıma ayarları bir kopyayı geri getirebilir. Kaydınızı uzaktan kurtaramaz veya silemeyiz.",
        ] },
        { heading: "Bağlantılar, e-posta ve hizmet sağlayıcılar", paragraphs: [
          "Hukuki bağlantılar bu siteyi tarayıcınızda açar. GitHub Pages güvenlik amacıyla ziyaretçilerin IP adresini kaydeder. Bize yazarsanız e-posta adresinizi, mesajınızı ve eklerinizi Gmail üzerinden alırız. Yazışmaları size yanıt vermek için kullanır ve yalnızca talebiniz veya yasal yükümlülüklerimiz için gereken süre boyunca saklarız. Oyun verilerini temizlemek e-postaları silmez.",
          "Google, Gmail ve Google Play hizmetlerini sunar. Siteyi GitHub barındırır. Bu sağlayıcılar verileri ülkeniz dışında işleyebilir ve kendi gizlilik ve saklama kurallarını uygular. Google Play, Android yedekleme hizmeti ve web sitesi yerel oyun kaydından ayrıdır.",
        ], links: providers },
        { heading: "Haklarınız ve çocukların gizliliği", paragraphs: [
          "Yaşadığınız yere ve geçerli mevzuata göre bilgilerinize erişebilir, kopyasını isteyebilir, düzeltme, silme veya işlemeyi kısıtlama talebinde bulunabilir, işlemeye itiraz edebilir ya da yetkili kuruma şikâyette bulunabilirsiniz. Kontrolümüzdeki kayıtlarla ilgili bize yazabilirsiniz. Destek bilgilerini talebinize yanıt vermek ve varsa yasal yükümlülüklerimizi yerine getirmek için kullanırız.",
          "Çocukların oynamak için iletişim bilgisi vermesi gerekmez. Çocuğunun bize bilgi gönderdiğini düşünen ebeveynler veya veliler inceleme ve uygulanabildiği ölçüde silme talep edebilir.",
        ], links: contact },
        { heading: "Değişiklikler", paragraphs: ["Uygulamalarımız değişirse bu sayfadaki yürürlük tarihini günceller, mevzuatın gerektirdiği bildirimleri yapar ve seçenekleri sunarız."] },
      ],
    },
    terms: {
      summary: `Bu koşullar ${legalOperator} tarafından Rice & Bean adıyla yayımlanan Juice Jam 3D’nin Android sürümü için geçerlidir. Yürürlük tarihi 22 Aralık 2026.`,
      sections: [
        { heading: "Oyunu kullanma", paragraphs: ["Oyunu uyumlu cihazlara yükleyip kişisel ve ticari olmayan amaçlarla oynayabilirsiniz. Geçerli yasalara ve Google Play koşullarına uyun. Ebeveyn veya veli izni gerekiyorsa oynamadan önce bu izni alın."] },
        { heading: "Jetonlar, ödüller ve eşyalar", paragraphs: ["Oynayarak jeton kazanabilir, jetonları yardımcılar ve fabrika temaları için harcayabilirsiniz. Devam biletleri uygun durumlarda oyuna devam etmenizi sağlar. Jetonlar, biletler, yardımcılar, ödüller ve kozmetik eşyalar yalnızca oyun içinde kullanılır. Parasal değerleri yoktur, devredilemez ve paraya çevrilemezler. Bu sürümde gerçek parayla satın alma yoktur.", "İlerlemeniz ve eşyalarınız cihazınızda saklanır. Depolama alanını temizlemek, oyunu yeniden kurmak veya cihaz değiştirmek kayıplara yol açabilir. Rice & Bean hesabı veya cihazlar arasında kayıt kurtarma hizmeti bulunmaz."] },
        { heading: "Hak sahipliği ve adil kullanım", paragraphs: ["Oyunun, görsellerin, müziğin, seslerin ve kodun hakları yayıncıya ve ilgili lisans sahiplerine aittir. İzinsiz kopya dağıtmayın, dolandırıcılık amacıyla bakiyeleri değiştirmeyin veya başkalarının cihazlarına müdahale etmeyin. Yasaların izin verdiği kullanımlar saklıdır."] },
        { heading: "Güncellemeler ve erişim", paragraphs: ["Hataları gidermek, uyumluluğu korumak veya içerikleri değiştirmek için güncelleme yapabiliriz. Erişim ve uyumluluk cihaza ve Android sürümüne göre değişebilir. Kesintisiz erişimi veya kaybolan yerel kaydın kurtarılmasını garanti edemeyiz."] },
        { heading: "Tüketici hakları ve değişiklikler", paragraphs: ["Bu koşullar, yasaların sınırlanmasına izin vermediği hakları, başvuru yollarını veya sorumlulukları sınırlamaz. Değişiklikleri yeni yürürlük tarihiyle burada yayımlar ve gerektiğinde bildirim yaparız."] },
        { heading: "İletişim", paragraphs: ["Juice Jam 3D desteği veya bu koşullarla ilgili sorularınız için Rice & Bean’e yazabilirsiniz."], links: contact },
      ],
    },
  },
};
