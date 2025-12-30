/*

Kullanıcı Bilgisi ve Yetki Kontrol Sistemi (Bölüm sonu canavarı)

Kullanıcıdan aşağıdaki bilgileri alarak bir kontrol sistemi yazınız:

Kullanıcıdan sırasıyla:

    Ad (string)
    Yaş (number)
    Çalışıyor mu? (evet / hayır)
    Rol (admin, editor, user)

Alınan bilgilere göre:

    Yaş 18’den küçükse → "Reşit değil"
    Yaş 18–65 arasıysa:
    Çalışıyorsa → "Çalışma çağında"
    Çalışmıyorsa → "Çalışma çağında ama çalışmıyor"
    Yaş 65’ten büyükse → "Emekli"

Rol bilgisine göre:

    admin → "Tüm yetkilere sahipsiniz"
    editor → "İçerik düzenleyebilirsiniz"
    user → "Sadece görüntüleme yetkiniz var"
    Diğer durumlar → "Geçersiz rol"

Sonuçları template literal kullanarak tek bir console'a yazdırınız.

*/

let userFistName = prompt("Adınızı Giriniz");
let userAge = Number(prompt("Yaşınızı Giriniz"));

let statusAge;
let statusWork;

if (userAge < 18) {
  statusAge = "Reşit Değil";
} else if (userAge >= 18 && userAge < 65) {
  let userWork = prompt("Çalışma Durumunuzu Giriniz (evet/hayır)");
  if (userWork === "evet") {
    statusWork = "Çalışma Çağında ve Çalışıyor";
  } else if (userWork === "hayır") {
    statusWork = "Çalışma Çağında Ama Çalışmıyor";
  }
} else if (userAge >= 65) {
  statusWork = "Emekli";
}

let statusAuthorization;
let userAuthorization = prompt("Yetki Durumunuzu Giriniz (admin/editor/user)");
if (userAuthorization === "admin") {
  statusAuthorization = "Tüm Yetkilere Sahipsiniz";
} else if (userAuthorization === "editor") {
  statusAuthorization = "İçerik Düzenleyebilirsiniz";
} else if (userAuthorization === "user") {
  statusAuthorization = "Sadece Görüntüleme Yetkiniz Var";
} else {
  statusAuthorization = "Geçersiz Yetki";
}

console.log(`Adınız : ${userFistName} Yaşınız : ${statusAge} Çalışma Durumunuz : ${statusWork}`);