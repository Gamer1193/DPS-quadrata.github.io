// chatbot.js

const chatToggle = document.getElementById('chatToggle');
const chatBody = document.getElementById('chatBody');
const chatForm = document.getElementById('chatForm');
const chatInput = chatForm.querySelector('input');
const chatbot = document.getElementById('chatbot');

// Toggle chatbot open/close
chatToggle.addEventListener('click', () => {
  if (chatBody.style.display === 'none') {
    chatBody.style.display = 'block';
    chatForm.style.display = 'flex';
    chatToggle.textContent = '-';
  } else {
    chatBody.style.display = 'none';
    chatForm.style.display = 'none';
    chatToggle.textContent = '+';
  }
});

// Append message to chat
function appendMessage(text, isUser = true) {
  const msg = document.createElement('div');
  msg.className = isUser ? 'user-message' : 'bot-message';
  msg.textContent = text;
  chatBody.appendChild(msg);
  chatBody.scrollTop = chatBody.scrollHeight;
}

// Handle chat submit
chatForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const message = chatInput.value.trim();
  if (!message) return;
  appendMessage(message, true);
  chatInput.value = '';

  try {
    appendMessage('Typing...', false);

    const response = await fetch('https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer YOUR_HUGGINGFACE_API_KEY', // Replace with your free HF key
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ inputs: { text: message } })
    });

    const data = await response.json();
    const botReply = data.generated_text || 'Sorry, I didn’t get that. Can you ask again?';

    // Remove typing...
    const typing = document.querySelector('.bot-message:last-child');
    if (typing) typing.remove();

    appendMessage(botReply, false);

  } catch (err) {
    console.error(err);
    appendMessage('Oops! Something went wrong. Please try again.', false);
  }
});

// Style messages
const style = document.createElement('style');
style.innerHTML = `
  .user-message, .bot-message {
    padding: 10px;
    margin: 6px 0;
    border-radius: 6px;
    max-width: 90%;
    word-wrap: break-word;
  }
  .user-message {
    background: var(--primary);
    color: white;
    align-self: flex-end;
  }
  .bot-message {
    background: #2a2a2a;
    color: white;
    align-self: flex-start;
  }
`;
document.head.appendChild(style);

// Set initial state
chatBody.style.display = 'block';
chatForm.style.display = 'flex';
