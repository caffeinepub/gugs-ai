import Time "mo:core/Time";
import Array "mo:core/Array";
import List "mo:core/List";
import Text "mo:core/Text";

actor {
  type Message = {
    sender : Text;
    content : Text;
    timestamp : Time.Time;
  };

  let messages = List.empty<Message>();

  public shared ({ caller }) func addMessage(sender : Text, content : Text) : async () {
    let message : Message = {
      sender;
      content;
      timestamp = Time.now();
    };
    messages.add(message);
  };

  public query ({ caller }) func getMessages() : async [Message] {
    messages.toArray();
  };

  public shared ({ caller }) func clearMessages() : async () {
    messages.clear();
  };

  public query ({ caller }) func getTopics() : async [Text] {
    [
      "General",
      "Technology",
      "Science",
      "Health",
      "Education",
      "Entertainment",
      "Sports",
      "Business",
    ];
  };
};
