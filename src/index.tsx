import { createCliRenderer, RGBA } from "@opentui/core";
import { createRoot } from "@opentui/react";
import { useState } from "react";

const renderer = await createCliRenderer({});

interface Message {
  role: "user" | "assistant";
  content: string;
}

const App = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");

  return (
    <box backgroundColor="#161616" height="100%" width="100%">
      <scrollbox margin={1} paddingTop={1} flexGrow={1} title=" Chat " border={["top"]}>
        {messages.map((msg, i) => (
          <box
            key={i}
            padding={1}
            marginBottom={1}
            border={["left"]}
            borderStyle="heavy"
            borderColor={msg.role === "user" ? RGBA.fromHex("#48FF48") : RGBA.fromHex("#4880FF")}
            backgroundColor={RGBA.fromHex("#242424")}
          >
            <text fg={RGBA.fromHex("#FFFFFF")}>{msg.content}</text>
          </box>
        ))}
      </scrollbox>

      <box
        border
        borderStyle="rounded"
        height={5}
        margin={1}
        marginBottom={0}
        paddingLeft={1}
        paddingRight={2}
      >
        <input
          placeholder="Ask anything..."
          focused
          onInput={setInput}
          value={input}
          onSubmit={(v) => {
            if (!v.trim()) return;

            setMessages((msgs) => [...msgs, { role: "user", content: v }]);
            setInput("");
          }}
          width={"100%"}
          height={"100%"}
          focusedBackgroundColor={RGBA.fromHex("#161616")}
          textColor={RGBA.fromHex("#FFFFFF")}
        ></input>
      </box>
    </box>
  );
};

createRoot(renderer).render(<App />);
