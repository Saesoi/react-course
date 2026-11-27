import robotProfileImage from '../assets/robot.png'
import userProfileCarl from '../assets/user-carl.jpg'
import './ChatMessage.css'
import dayjs from 'dayjs'

export default function ChatMessage({ message, sender}){
  const time = dayjs().format('h:mma');
  //const message = props.message;
  //const sender = props.sender;
  //const { message, sender } = props;

  /*
  if(sender === 'robot'){
    return(
      <div>
        <img src="robot.png" width="50"/> 
        {message}
    </div>
    )
  }
    */

  return(
    <div className={
      sender === 'user' ? 'chat-message-user' : 'chat-message-robot'
    }>
      {sender === 'robot' &&  (
        <img src={robotProfileImage} className="chat-message-profile"/>
      )}
      <div className="chat-message-text">
        {message} 
        <div className="chat-message-time">
          {time}
        </div>
      </div>
      {sender === 'user' && (
        <img src={userProfileCarl} className="chat-message-profile" />
      )}
    </div>
  )
}