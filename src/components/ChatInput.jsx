import { useState } from 'react'
import { Chatbot } from 'supersimpledev';

export function ChatInput({chatMessages, setChatMessages}) {
      const [inputText, setInputText ]= useState('');
       const [isLoading, setIsLoading] = useState(false);
      function saveInputText(event){
        setInputText(event.target.value);
      }
       async function sendMessage()
      { 
        setInputText('');
        if (isLoading || inputText === '') {
            return;
          }

         
          setIsLoading(true);
        const newChatMessages= 
        [
          ...chatMessages,
          {
            message:inputText,
            sender:'user',
            id: crypto.randomUUID()
          }

          
         ]
          setChatMessages([
            ...newChatMessages,
           
            {
              message: <img src="loading-spinner.gif" 
              className="loading-spinner" />,
              sender: 'robot',
              id: crypto.randomUUID()
            }
          ]);
         const response = await Chatbot.getResponseAsync(inputText);
          setChatMessages([
          ...newChatMessages,
          {
            message:response,
            sender:'robot',
            id: crypto.randomUUID()
          }

          
         ]);
        
          setIsLoading(false);
      }

      function handleKeyDown(event){
        if (event.key === 'Enter'){
          sendMessage();
        }
        else if (event.key === 'Escape')
        {
          setInputText('');
        }
      }
        return (
           
           <div className = "chat-input-container">
                <input 
                  placeholder = " Send a message to chatbot" 
                  size = "30  " 
                  onChange={saveInputText}
                  value={inputText}
                  onKeyDown={handleKeyDown}
                  className = "chat-input"
                />
                <button
                  onClick={sendMessage}
                  className="send-button"
                >send</button>
           </div>
        );
    }