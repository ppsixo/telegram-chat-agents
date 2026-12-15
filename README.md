# Telegram Chat Agents

Raise a duck with a friend, then ask it what you missed. Tap a quote in its answer to find the original message.

An independent interaction study by [@dervit](https://t.me/dervit).

## Try it locally

[Download the source ZIP](https://github.com/ppsixo/telegram-chat-agents/archive/refs/heads/main.zip), extract the folder and open `index.html` in a browser. The demo works offline without a build step, an account or API keys.

1. Tap the egg in Lisa’s chat. Her message helps Mike hatch.
2. Tap **Understood**, then tap Mike again to watch him grow. Pick a hairstyle under **Customize** and press **Save Look**.
3. Go back to Chats. **Agent** takes the place of **Calls**. Choose Mike or one of the five other ducks.
4. Choose **Summarize my chat with Lisa**. Watch Mike follow the message, pause and look back at the answer.
5. Tap the quoted message to return to its place in Lisa’s conversation.

Use the hint below the phone for the next action. Replay resets the demo.

## What runs here

The app uses fictional sample conversations and scripted replies. It never connects to Telegram or an AI service. Typed messages stay in memory for the current session. Each duck is linked to a different sample conversation.

The browser version uses initials and a vector duck drawn in code. The personal photos, recording and final film stay outside the repository. The optional [motion study](motion/README.md) contains the timing and pose calculations used for the 30-second film.

## Source map

| File | What to change |
| --- | --- |
| [app.js](app.js) | Conversations, growth stages, navigation, prompts and quote jumps |
| [duck.js](duck.js) | SVG artwork, hairstyles, eye direction and wing poses |
| [style.css](style.css) | Phone layout, glass controls, transitions and reduced motion |
| [index.html](index.html) | Page structure, local resources and browser permissions |
| [motion/agent.cpp](motion/agent.cpp) | Optional 60 fps timeline and texture projection |

The original code in this repository is available under the [MIT License](LICENSE). This project is independent of Telegram.
