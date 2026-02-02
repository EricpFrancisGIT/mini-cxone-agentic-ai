function uuidv4() {
    // Simple UUID v4 generator (good enough for a project)
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === "x" ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }
  
  const chatEl = document.getElementById("chat");
  const msgEl = document.getElementById("message");
  const sendBtn = document.getElementById("send");
  const convoEl = document.getElementById("conversationId");
  
  // Persist a conversationId across refreshes
  const STORAGE_KEY = "miniCxoneConversationId";
  let conversationId = localStorage.getItem(STORAGE_KEY);
  if (!conversationId) {
    conversationId = uuidv4();
    localStorage.setItem(STORAGE_KEY, conversationId);
  }
  convoEl.textContent = conversationId;
  
  function appendMessage(role, text) {
    const row = document.createElement("div");
    row.className = `msg ${role}`;
  
    const badge = document.createElement("div");
    badge.className = "badge";
    badge.textContent = role === "user" ? "You" : "Agent";
  
    const bubble = document.createElement("div");
    bubble.className = "bubble";
    bubble.textContent = text;
  
    row.appendChild(badge);
    row.appendChild(bubble);
    chatEl.appendChild(row);
    chatEl.scrollTop = chatEl.scrollHeight;
  }
  
  async function fakeBotReply(userText) {
    // Day 1: local fake reply (Day 2 becomes API Gateway)
    return `Got it. (fake agent)\nYou said: "${userText}"\nConversationId: ${conversationId}`;
  }
  
  async function sendMessage() {
    const text = msgEl.value.trim();
    if (!text) return;
  
    appendMessage("user", text);
    msgEl.value = "";
    msgEl.focus();
  
    sendBtn.disabled = true;
    try {
      const reply = await fakeBotReply(text);
      appendMessage("bot", reply);
    } finally {
      sendBtn.disabled = false;
    }
  }
  
  sendBtn.addEventListener("click", sendMessage);
  msgEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter") sendMessage();
  });
  
  // Seed welcome message
  appendMessage("bot", "Welcome. Describe your issue, and I’ll try to help. (Day 1: UI only)");
  