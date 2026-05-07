import Debug "mo:core/Debug";
import Set "mo:core/Set";
import Types "../types/waitlist";
import WaitlistLib "../lib/waitlist";

mixin (emails : Set.Set<Text>) {
  /// Submit an email address to join the RAZOY waitlist.
  public func joinWaitlist(email : Text) : async Types.SignupResult {
    Debug.todo();
  };

  /// Return the total number of waitlist signups.
  public query func getWaitlistCount() : async Nat {
    Debug.todo();
  };
};
