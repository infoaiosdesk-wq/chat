// check if code is running inside a browser environment
export const isBrowser = typeof window !== "undefined";

export const limitChar = (string, limit) => {
  if (string.length < limit) return string;
  return string.slice(0, limit) + "...";
};

// A utility function for handling API requests with info like loading, success, and error handlers.
export const requestHandler = async (api, setLoading, onSuccess, onError) => {
  setLoading && setLoading(true);

  try {
    const res = await api();
    const { data } = res;

    if (data?.statusCode === "10000") {
      onSuccess(data);
    }
  } catch (error) {
    console.error("Error:", error); // Log the error
    // if ([401, 403].includes(error?.response?.data?.statusCode)) {
    // localStorage.clear();
    // if (isBrowser) window.location.href = "/login";
    onError(error?.response?.data?.message || "Something went wrong");
  } finally {
    setLoading && setLoading(false);
  }
};

// class providing utility methods for localStorage
export class LocalStorage {
  // get a value from the localStorage
  static get(key) {
    if (!isBrowser) return;
    const value = localStorage.getItem(key);

    if (value) {
      try {
        return JSON.parse(value);
      } catch (error) {
        return null;
      }
    }
    return null;
  }

  // set a value in the localStorage
  static set(key, value) {
    if (!isBrowser) return;
    localStorage.setItem(key, JSON.stringify(value));
  }

  // remove a value from the localStorage
  static remove(key) {
    if (!isBrowser) return;
    localStorage.removeItem(key);
  }

  // clear the localStorage
  static clear() {
    if (!isBrowser) return;
    localStorage.clear();
  }
}

// a utility function to get the chat object metadata and filter's it and return
export const getChatObjectMetadata = (chat, currentUser) => {
  let lastMessage = "No messages yet";

  if (chat.lastMessage) {
    if (
      chat.lastMessage.content &&
      isValidJSON(chat.lastMessage.content)
    ) {
      const message = JSON.parse(chat.lastMessage.content);
      if (message.call) {
        let callMessage;
        const callType =
          message.call.type === "video" ? "Video call" : "Audio call";
        const callStatus = message.call.status;

        if (callStatus === "missed") {
          callMessage = `Missed ${callType.toLowerCase()}`;
        } else if (callStatus === "ended") {
          callMessage = `${callType} ended`;
        } else {
          callMessage = `${callType}`;
        }
        lastMessage = callMessage;
      } else {
        lastMessage = chat.lastMessage.content;
      }
    } else if (chat.lastMessage.content) {
      lastMessage = chat.lastMessage.content;
    } else if (chat.lastMessage.attachments?.length > 0) {
      lastMessage = `${chat.lastMessage.attachments.length} attachment${
        chat.lastMessage.attachments.length > 1 ? "s" : ""
      }`;
    }
  }

  if (chat.isGroupChat) {
    // filter the metadata based on the group chat
    return {
      avatar: "https://via.placeholder.com/100x100.png", // default avatar for group chat
      title: chat.name,
      description: `${chat.participants.length} members joined`,
      lastMessage: chat.lastMessage
        ? chat.lastMessage.sender?.username + ": " + lastMessage
        : lastMessage,
    };
  } else {
    // filter the metadata based on the one-to-one chat
    const participant = chat.participants?.find(
      (participant) => participant._id !== currentUser?._id
    );

    // return the filtered metadata
    return {
      avatar: participant?.avatarUrl,
      title: participant?.username,
      description: participant?.email,
      lastMessage,
    };
  }
};

// Function to find the opponent participant (assuming you are user2)
export const getOpponentParticipant = (participants, currentUserId) => {
  return participants?.find((participant) => participant._id !== currentUserId);
};

// function to check if a string is valid json object
export const isValidJSON = (str) => {
  try {
    JSON.parse(str);
  } catch (e) {
    return false;
  }
  return true;
};
