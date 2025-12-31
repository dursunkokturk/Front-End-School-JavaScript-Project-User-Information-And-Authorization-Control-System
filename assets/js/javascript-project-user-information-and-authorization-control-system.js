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

let userName = prompt("Adınızı Giriniz");
let userAge = Number(prompt("Yaşınızı Giriniz"));
let userWork = prompt("Çalışma Durumunuzu Giriniz (evet/hayır)");

if (userAge < 18) {
  userStatus = "Reşit Değil";
} else if (userAge >= 18 && userAge < 65 && userWork === "evet") {
  userStatus = "Çalışma Çağında ve Çalışıyor";
} else if (userAge >= 18 && userAge < 65 && userWork === "hayır") {
  userStatus = "Çalışma Çağında Ama Çalışmıyor";
}
else if (userAge >= 65) {
  userStatus = "Emekli";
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

console.log(`Adınız : ${userName} Yaşınıza Göre Çalışma Durumunuz : ${userStatus} Yetki Durumunuz : ${statusAuthorization}`);