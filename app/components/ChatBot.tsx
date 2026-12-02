"use client";

import { useState } from "react";
import { FaRegCommentDots } from "react-icons/fa";

const ChatBot = () => {
    const [isOpen, setIsOpen] = useState(false);

    const handleSendMessage = (message) => {
        // Handle sending message logic here
        const outputContainer = document.querySelector(".next-chatbot-messages");
        const newMessage = document.createElement("p");
        newMessage.className = "next-chatbot-message user-message";
        newMessage.textContent = message;
        outputContainer.appendChild(newMessage);
        outputContainer.scrollTop = outputContainer.scrollHeight;
    }

    const toggleChatbot = () => {
        setIsOpen(!isOpen);
        const messages = document.querySelector(".next-chatbot-messages");
        messages && (messages.innerHTML = ""); // Clear messages when closing the chatbot


    };

    return (
        <div className={`next-chatbot-container ${isOpen ? "open" : ""}`}>
            <button className="next-chatbot-toggle" onClick={toggleChatbot}>
                <FaRegCommentDots />
            </button>
            <div className={`next-chatbot`}>
                <div className="next-chatbot-header">   
                    <h3 className="next-chatbot-title">Chat with us</h3>
                    <button className="next-chatbot-close" onClick={toggleChatbot}>X</button>
                </div>
                <div className="next-chatbot-body">
                    <h3 className="next-chatbot-message">Hi there! How can we help you today?</h3>
                    <div className="next-chatbot-messages">
                        {/* Messages will be displayed here */}
                    </div>  
                    <div className="next-chatbot-input-container">
                        <input type="text" className="next-chatbot-input" placeholder="Type your message..." onKeyPress={(e) => {
                            if (e.key === "Enter") {
                                handleSendMessage(e.target.value);
                                e.target.value = "";
                            }
                        }}  /> 
                        <button className="next-chatbot-send-button" onClick={() => {
                            const input = document.querySelector(".next-chatbot-input");
                            handleSendMessage(input.value);
                            input.value = "";
                        }}>Send</button>
                    </div>
                </div>
            </div>
        </div>
    );
}   

export default ChatBot;

