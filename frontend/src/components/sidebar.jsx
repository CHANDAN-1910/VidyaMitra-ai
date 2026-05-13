import React from "react";

export default function Sidebar({
  history
}) {

  return (
    <div className="sidebar">

      {/* LOGO */}
      <div className="logo">
        🤖 VidyaMitra AI
      </div>

      {/* NEW CHAT BUTTON */}
      <button className="new-chat-btn">
        + New Chat
      </button>

      {/* TITLE */}
      <h3
        style={{
          marginBottom: "15px",
          marginTop: "20px"
        }}
      >
        Recent Chats
      </h3>

      {/* CHAT HISTORY */}
      <div
        style={{
          maxHeight: "70vh",
          overflowY: "auto",
          paddingRight: "5px"
        }}
      >

        {history.length === 0 ? (

          <p>No chats yet</p>

        ) : (

          history.map((chat, index) => (

            <div
              key={index}
              className="history-item"
              style={{
                marginBottom: "10px",
                padding: "10px",
                borderRadius: "10px",
                background: "#1e293b",
                cursor: "pointer"
              }}
            >

              {
                chat.message.length > 30
                  ? chat.message.slice(0, 30) + "..."
                  : chat.message
              }

            </div>

          ))

        )}

      </div>

    </div>
  );
}