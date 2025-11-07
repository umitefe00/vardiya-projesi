Feature: Başarılı Kullanıcı Girişi

  Scenario: Kullanıcı doğru bilgilerle giriş yapar
    Given Kullanıcı Girişi sayfasına gittim
    When kullanıcı "test@mail.com" e-posta ve "123456" şifresini girdi
    And Giriş Yap butonuna tıkladı
    Then kullanıcı ana sayfaya yönlendirilmelidir
    And 'Hoş Geldin, Test Kullanıcısı!' mesajını görmeli
