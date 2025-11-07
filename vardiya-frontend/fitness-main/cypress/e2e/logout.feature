Feature: Kullanıcı Çıkışı

  Scenario: Kullanıcı çıkış yapar
    Given Kullanıcı Girişi sayfasına gittim
    When kullanıcı "test@mail.com" e-posta ve "123456" şifresini girdi
    And Giriş Yap butonuna tıkladı
    Then kullanıcı ana sayfaya yönlendirilmelidir
    When kullanıcı 'Çıkış Yap' butonuna tıkladı
    Then kullanıcı giriş sayfasına yönlendirilmelidir
