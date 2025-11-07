Feature: Boş Şifre Alanı

  Scenario: Kullanıcı şifre girmeden giriş yaparsa
    Given Kullanıcı Girişi sayfasına gittim
    When kullanıcı "test@mail.com" e-posta ve "" şifresini girdi
    And Giriş Yap butonuna tıkladı
    Then kullanıcı ana sayfaya yönlendirilmemeli
    And Şifre alanı boş uyarısını görmeli
