import one from "../assets/images/instagram.png"
import two from "../assets/images/instagram.webp"

function Intro(){
    return(
        <div className='login_s1'>

        <div className='logo_img'>
          <img src={one} alt="instalogo" />
        </div>

        <div className='loginhead'>
          <h1>See everyday moments from <br/> your <span>close friends</span></h1>
        </div>

        <div className='aboutImg'>
          <img src={two} alt="postimg" />
        </div>

      </div>
    )
}
export default Intro