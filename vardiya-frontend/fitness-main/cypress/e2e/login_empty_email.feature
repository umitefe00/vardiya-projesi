Feature: Boş E-posta Alanı

  Scenario: Kullanıcı e-posta girmeden giriş yaparsa
    Given Kullanıcı Girişi sayfasına gittim
    When kullanıcı "" e-posta ve "123456" şifresini girdi
    And Giriş Yap butonuna tıkladı
    Then kullanıcı ana sayfaya yönlendirilmemeli
    And E-posta alanı boş uyarısını görmeli
