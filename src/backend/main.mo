import Set "mo:core/Set";
import WaitlistMixin "mixins/waitlist-api";

actor {
  let emails = Set.empty<Text>();

  include WaitlistMixin(emails);
};
