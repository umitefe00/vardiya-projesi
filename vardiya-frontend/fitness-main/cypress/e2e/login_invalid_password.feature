Feature: Hatalı Şifre ile Giriş

  Scenario: Kullanıcı yanlış şifre girerse uyarı alır
    Given Kullanıcı Girişi sayfasına gittim
    When kullanıcı "test@mail.com" e-posta ve "yanlışsifre" şifresini girdi
    And Giriş Yap butonuna tıkladı
    Then kullanıcı ana sayfaya yönlendirilmemeli
    And Hatalı şifre uyarısını görmeli
