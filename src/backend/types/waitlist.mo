module {
  public type SignupResult = {
    #ok : { count : Nat };
    #duplicate;
    #invalidEmail;
  };
};
