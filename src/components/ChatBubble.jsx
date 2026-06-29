import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const HER_AVATAR = "/chat-avatar.jpg";
const VIEWER_AVATAR = "/bunny.jpg";

export default function ChatBubble({ open, onClose }) {
  const [messages, setMessages] = useState([
    { from: "her", text: "要天天开心哦菠萝！不开心我也会逗你开心的......" },
  ]);
  const [replyStep, setReplyStep] = useState(0);
  const [optionChosen, setOptionChosen] = useState(false);
  const bottomRef = useRef(null);

  const scrollToBottom = useCallback(() => {
    setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
  }, []);

  const sendMessage = useCallback((text, from) => {
    setMessages((prev) => [...prev, { from, text }]);
    scrollToBottom();
  }, [scrollToBottom]);

  const chooseOption = useCallback(() => {
    if (optionChosen) return;
    setOptionChosen(true);
    sendMessage("你打算怎么逗我开心", "viewer");
    setReplyStep(1);
  }, [optionChosen, sendMessage]);

  useEffect(() => {
    if (replyStep === 0) return;
    const sequences = {
      1: () => setTimeout(() => { sendMessage("江苏入有的是力气和手段嘿嘿...我先给你买一百根麦旋风，然后...", "her"); setReplyStep(2); }, 2000),
      2: () => setTimeout(() => { sendMessage("......", "her"); setReplyStep(3); }, 2000),
      3: () => setTimeout(() => { sendMessage("......", "viewer"); setReplyStep(4); }, 1200),
      4: () => setTimeout(() => { sendMessage("......", "her"); setReplyStep(5); }, 1000),
      5: () => setTimeout(() => { sendMessage("...", "viewer"); setReplyStep(6); }, 1000),
      6: () => setTimeout(() => { sendMessage("...", "her"); setReplyStep(7); }, 800),
      7: () => setTimeout(() => { sendMessage("22:30", "time"); }, 600),
    };
    const timer = sequences[replyStep]?.();
    return () => timer && clearTimeout(timer);
  }, [replyStep, sendMessage]);

  useEffect(() => { scrollToBottom(); }, [messages, scrollToBottom]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm" />

          <motion.div
            className="relative z-10 w-full max-w-sm h-[85vh] sm:h-[520px] bg-[#ededed] rounded-xl shadow-2xl overflow-hidden flex flex-col"
            initial={{ scale: 0.9, y: 40, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 40, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-[#ededed] px-4 py-3 flex items-center gap-3 border-b border-stone-300/80 flex-shrink-0">
              <button onClick={onClose} className="text-stone-500 hover:text-stone-700 text-lg cursor-pointer">←</button>
              <span className="text-stone-800 font-medium text-[15px]">吃个🥚吧！</span>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3">
              {messages.map((msg, i) => {
                if (msg.from === "time") {
                  return (
                    <div key={i} className="flex justify-center py-1">
                      <span className="text-[11px] text-stone-400 bg-stone-200/60 px-2 py-0.5 rounded">{msg.text}</span>
                    </div>
                  );
                }
                const isHer = msg.from === "her";
                return (
                  <motion.div
                    key={i}
                    className={`flex items-start gap-2 ${isHer ? "" : "flex-row-reverse"}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <img
                      src={isHer ? HER_AVATAR : VIEWER_AVATAR}
                      alt=""
                      className="w-9 h-9 rounded-md object-cover flex-shrink-0"
                    />
                    <div className="flex flex-col max-w-[72%]">
                      <div
                        className={`relative px-3 py-2.5 rounded-lg text-[14px] leading-relaxed shadow-sm ${
                          isHer ? "bg-white text-stone-800" : "bg-[#95ec69] text-stone-800"
                        }`}
                        style={{ [isHer ? "borderTopLeftRadius" : "borderTopRightRadius"]: "4px" }}
                      >
                        {msg.text}
                        <div
                          className="absolute"
                          style={
                            isHer
                              ? { left: "-6px", top: "12px", width: 0, height: 0, borderTop: "6px solid transparent", borderBottom: "6px solid transparent", borderRight: "6px solid white" }
                              : { right: "-6px", top: "12px", width: 0, height: 0, borderTop: "6px solid transparent", borderBottom: "6px solid transparent", borderLeft: "6px solid #95ec69" }
                          }
                        />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
              <div ref={bottomRef} />
            </div>

            {/* Option bar */}
            <div className="px-3 py-3 border-t border-stone-300/80 bg-white/70 flex-shrink-0">
              {!optionChosen ? (
                <button
                  onClick={chooseOption}
                  className="w-full text-center py-2.5 px-4 rounded-lg bg-white border border-stone-200 text-[14px] text-stone-600 hover:bg-green-50 hover:border-green-300 hover:text-green-700 transition-all cursor-pointer"
                >
                  你打算怎么逗我开心
                </button>
              ) : (
                <p className="text-center text-[13px] text-stone-400">对方正在输入...</p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
