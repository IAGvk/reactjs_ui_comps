import React, { useState, useEffect, useRef } from "react";
import { X, Bot, Send, User } from "lucide-react";
import { chatMessages } from "@/constants/data";

const Chatbot = () => {
  const [open, setOpen] = useState(false);

  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [open]);

  return (
    <div className="h-full">
      {!open ? (
        <Bot
          className="w-12 h-12 text-black cursor-pointer"
          onClick={() => {
            setOpen(true);
          }}
        />
      ) : (
        <div className=" w-100 bg-[#eae3ee] flex flex-col justify-between border-0 rounded-3xl">
          <div className="relative flex justify-between  rounded-t-3xl pt-3 pb-2 px-5">
            <h3 className="text-lg font-semibold text-black ">Chat Bot</h3>
            <button className="text-black" onClick={() => setOpen(false)}>
              <X />
            </button>
            <div className="absolute border-b-2 border-slate-600 bottom-0 left-5 right-5"></div>
          </div>
          <div className="flex flex-col">
            <div
              className="max-h-[450px] overflow-auto px-2 pt-3 pb-1"
              ref={scrollRef}
            >
              {chatMessages.map((message, i) => (
                <div
                  className={`flex ${
                    message.isBot && "flex-row-reverse"
                  } justify-start items-center text-black`}
                  key={i}
                >
                  {!message.isBot ? (
                    <User className="pl-1 h-8 w-8" />
                  ) : (
                    <Bot className="pr-1 h-8 w-8" />
                  )}
                  <div className="border-0 rounded-lg bg-secondary px-3 py-2 mx-1 my-2 text-sm  max-w-72 break-all">
                    {message.text}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <form
            className="flex justify-between pl-3 pr-2 pb-4 pt-2"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              className="w-full rounded-md px-2 ring-purple-200 ring-1 focus:ring-2 focus:shadow-lg focus:shadow-purple-300/35 outline-none"
              type="text"
              name="inputBox"
              placeholder="Enter your prompt here..."
              autoComplete="off"
            />
            <button className="text-black p-2 h-10 w-10">
              <Send />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default Chatbot;
