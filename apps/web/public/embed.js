(function () {
    const script = document.currentScript;
    const projectId = script.getAttribute('data-project');
    const apiBase = 'http://localhost:8000'; // API Port

    // Inject Styles
    const style = document.createElement('style');
    style.textContent = `
    #docsai-widget {
      position: fixed;
      bottom: 20px;
      right: 20px;
      z-index: 9999;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }
    #docsai-bubble {
      width: 60px;
      height: 60px;
      background: #4f46e5;
      border-radius: 50%;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 12px rgba(79, 70, 229, 0.4);
      transition: transform 0.2s;
    }
    #docsai-bubble:hover { transform: scale(1.1); }
    #docsai-chat {
      display: none;
      width: 380px;
      height: 520px;
      background: white;
      border-radius: 16px;
      bottom: 80px;
      right: 0;
      position: absolute;
      flex-direction: column;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.15);
      border: 1px solid #e2e8f0;
      overflow: hidden;
    }
    #docsai-chat.active { display: flex; }
    #docsai-header {
      padding: 16px;
      background: #4f46e5;
      color: white;
      font-weight: bold;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    #docsai-messages {
      flex: 1;
      padding: 16px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 12px;
      background: #f8fafc;
    }
    .docsai-msg {
      max-width: 85%;
      padding: 10px 14px;
      border-radius: 12px;
      font-size: 14px;
      line-height: 1.5;
    }
    .docsai-user { background: #4f46e5; color: white; align-self: flex-end; border-bottom-right-radius: 2px; }
    .docsai-ai { background: white; color: #1e293b; align-self: flex-start; border-bottom-left-radius: 2px; border: 1px solid #e2e8f0; }
    #docsai-input-area {
      padding: 12px;
      border-top: 1px solid #e2e8f0;
      display: flex;
      gap: 8px;
    }
    #docsai-input {
      flex: 1;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 8px 12px;
      outline: none;
    }
    #docsai-input:focus { border-color: #4f46e5; }
    #docsai-send {
      background: #4f46e5;
      color: white;
      border: none;
      border-radius: 8px;
      padding: 8px 16px;
      cursor: pointer;
    }
  `;
    document.head.appendChild(style);

    // Build UI
    const container = document.createElement('div');
    container.id = 'docsai-widget';
    container.innerHTML = `
    <div id="docsai-chat">
      <div id="docsai-header">
        <span>Assistant</span>
        <button style="background:none; border:none; color:white; cursor:pointer; font-size:20px;" onclick="window.toggleDocsAI()">×</button>
      </div>
      <div id="docsai-messages">
        <div class="docsai-msg docsai-ai">Hello! How can I help you with the documentation today?</div>
      </div>
      <form id="docsai-input-area">
        <input type="text" id="docsai-input" placeholder="Ask a question..." autocomplete="off">
        <button type="submit" id="docsai-send">Send</button>
      </form>
    </div>
    <div id="docsai-bubble">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z"/></svg>
    </div>
  `;
    document.body.appendChild(container);

    // Logic
    const bubble = document.getElementById('docsai-bubble');
    const chat = document.getElementById('docsai-chat');
    const form = document.getElementById('docsai-input-area');
    const input = document.getElementById('docsai-input');
    const messages = document.getElementById('docsai-messages');

    window.toggleDocsAI = () => chat.classList.toggle('active');
    bubble.onclick = window.toggleDocsAI;

    const appendMsg = (text, type) => {
        const div = document.createElement('div');
        div.className = \`docsai-msg docsai-\${type}\`;
    div.textContent = text;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
    return div;
  };

  form.onsubmit = async (e) => {
    e.preventDefault();
    const query = input.value.trim();
    if (!query) return;

    appendMsg(query, 'user');
    input.value = '';

    const aiMsg = appendMsg('...', 'ai');

    try {
      const res = await fetch(\`\${apiBase}/api/ask/\${projectId}\`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query })
      });
      const data = await res.json();
      aiMsg.textContent = data.answer;
    } catch (err) {
      aiMsg.textContent = "Error: Could not reach the assistant.";
    }
  };
})();
