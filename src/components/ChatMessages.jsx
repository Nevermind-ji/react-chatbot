import { useRef, useEffect } from 'react'
import {ChatMessage} from './ChatMessage';
 function ChatMessages({chatMessages}){
      // useRef lets us automatically save an HTML element from the component
      // this code creates a ref, that is a container with special React features
      const chatMessagesRef = useRef(
      null
      );

    // useEffect is another react hook like useState
    // useEffect lets us run some code after the component is created or updated
      useEffect(()=>{
       const containerElem =  chatMessagesRef.current;
       if(containerElem){
          containerElem.scrollTop = containerElem.scrollHeight;
       }
      },[chatMessages]);
      // when this second parameter is left empty array, it runs only once, after the component is created
      // the second parameter in useEffect when an array is called Dependency array
      // Dependency array lets us control when useEffect runs 
      // it is good to give a dependancy array to useEffect to avoid running too often
return(
  <div
  className = "chat-messages-container"
  ref = {chatMessagesRef}> 
        {chatMessages.map((chatMessage) => {
        return(
            <ChatMessage
                message={chatMessage.message}
                sender={chatMessage.sender}
                key = {chatMessage.id}
            />
        );
    })}
    </div>
  );
    }
    export default ChatMessages;