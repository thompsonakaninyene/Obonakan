import { useState } from 'react'
import './style.css'
export default
function ProfileChild(props) {
    //likes button
    const [likes, setLikes] = useState(0)
    const updateLikes = () =>{
        setLikes(likes + 1)
    }
    //follow button
    const [isFollowing, setIsFollowing] = useState(false);
    const handleFollowClick = () => {
        setIsFollowing(!isFollowing);
    }
    //shows button
    const [showFullBio, setShowFullBio] = useState(false)
    const handleShowmore = () => {
        setShowFullBio(!showFullBio)
    }
    const fullBio = props.bio || "";
    const LIMIT = 50;
    const isBioLong = fullBio.length > LIMIT;

    const displayBio = () => {
        if (showFullBio || !isBioLong) {
            return fullBio
        }
        return fullBio.substring(0, LIMIT) + '...';
    }

    return(
        <div className='main-div'>
            <section>
                <div>
            <img src={props.img} />
           <h2>{props.name}</h2>
            
            

            <p className='bio-page'>{displayBio()}</p>
           <span>Phone:  <p>{props.phoneNumber}</p></span>
            <span>Email: <p>{props.Email}</p></span>
            <span>Profession:
                <p>{props.profession}</p>
            </span>
        </div>
         <div className='gen-btn'>
                <button  onClick={updateLikes}  className='like-btn'>Like {likes}</button>
                <button onClick={handleFollowClick}  className={`follow-btn ${isFollowing ? 'Following' :''}`} >  {isFollowing ? 'following' : 'follow'}</button>
                {isBioLong && (
                <button onClick={handleShowmore} className='show-btn' >{showFullBio ? 'Show Less' : 'Show More'}</button>
                )}
            </div>
            </section>
        </div>
    )
}