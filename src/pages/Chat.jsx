import  { useState } from "react";
import { Bot, Send, User } from "lucide-react";
import { chatMessages, selectionTabs } from "@/constants/data";
import Card from "@/components/Card";
import SelectionTab from "@/components/SelectionTab";

const BotMessage = ({ message }) => (
  <div className="flex justify-start">
    <div className="flex-shrink-0 mr-3">
      <Bot size={25} className="text-primary" />
    </div>
    <div className="max-w-xs md:max-w-md rounded-lg p-3 bg-primary text-white">
      <div className="flex items-center justify-between">
        <span>{message}</span>
      </div>
    </div>
  </div>
);

const UserMessage = ({ message }) => (
  <div className="flex justify-end gap-3">
    <div className="max-w-xs md:max-w-md rounded-lg p-3 bg-gray-300 text-indigo-900">
      <span>{message}</span>
    </div>
    <div className=" mt-2">
      <User size={25} className="text-accent" />
    </div>
  </div>
);

const SelectionTabs = () => {
  const [selection, setSelection] = useState({});
  return (
    <div className="flex items-center gap-2">
      {selectionTabs.map((elem, i) => (
        <SelectionTab
          onClick={() => setSelection((prev) => ({ ...prev, [i]: !prev[i] }))}
          text={elem.text}
          star={elem.recommend}
          active={selection[i]}
        />
      ))}
    </div>
  );
};

function Chat() {
  return (
    <Card title={<SelectionTabs />}>
      {chatMessages.map((message, index) =>
        message.isBot ? (
          <BotMessage key={index} message={message.text} />
        ) : (
          <UserMessage key={index} message={message.text} />
        )
      )}
      <div className="flex gap-3 mt-8">
        <input
          type="text"
          className="flex-grow bg-grayish text-black border border-gray-400 rounded-full px-4 py-2 focus:outline-none focus:ring-1 focus:border-primary focus:ring-primary"
          placeholder="Type a message..."
        />
        <button className=" bg-primary text-white rounded-full px-2.5 hover:bg-grayish hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary">
          <Send size={20} />
        </button>
      </div>
    </Card>
  );
}

export default Chat;
