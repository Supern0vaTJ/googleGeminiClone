import './Main.css'
import { assets } from '../../assets/assets' 


const Main = () => {
  return (
    <>
    <div className='main'>
        <div className="nav">
            <p>tripAI</p>
            <img src={assets.user_icon} alt='' />

        </div>
        <div className="main-container">
          <div className="greet">
            <p><span>Hello, Tripurari</span></p>
            <p>How can I help you today?</p>
          </div>
          <div className="cards">
            <div className="card">
              <p>Suggest beautiful places to see on an upcoming road trip</p>
              <img src={assets.compass_icon} alt="" />
            </div>
            <div className="card">
              <p>Briefly summarize this concept: urban planning</p>
              <img src={assets.bulb_icon} alt="" />
            </div>
            <div className="card">
              <p>Brainstorm team bonding activities for our work retreat</p>
              <img src={assets.message_icon} alt="" />
            </div>
            <div className="card">
              <p>Improve the readability of the code</p>
              <img src={assets.code_icon} alt="" />
            </div>
          </div>
          <div className="main-bottom">
            <div className="search-box">
              <input type="text" placeholder='Enter a promt here' />
              <div>
                <img src={assets.gallery_icon} alt="" />
                <img src={assets.mic_icon} alt="" />
                <img src={assets.send_icon} alt="" />
              </div>
            </div>
            <p className="bottom-info">
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ab, totam sed enim aspernatur laboriosam laborum incidunt nemo tenetur odio harum!
            </p>
          </div>
        </div>


    </div>
    </>
  )
}
export default Main