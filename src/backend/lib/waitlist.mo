import Debug "mo:core/Debug";
import Set "mo:core/Set";
import Types "../types/waitlist";

module {
  /// Validates that `email` contains exactly one '@' and a non-empty domain.
  public func isValidEmail(email : Text) : Bool {
    Debug.todo();
  };

  /// Adds the email to the set if valid and not duplicate.
  /// Returns the appropriate SignupResult.
  public func signup(
    emails : Set.Set<Text>,
    email : Text,
  ) : Types.SignupResult {
    Debug.todo();
  };

  /// Returns the current number of waitlist entries.
  public func count(emails : Set.Set<Text>) : Nat {
    Debug.todo();
  };
};
