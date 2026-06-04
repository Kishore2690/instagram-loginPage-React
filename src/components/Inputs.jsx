import { useState } from "react"
import axios from "axios";
import { useNavigate } from "react-router-dom"

function Inputs() {

    const [uname, setUname] = useState("")
    const [pword, setPword] = useState("")
    const[reguser,setReguser]=useState(true)
    const Navigate = useNavigate()



    function checkUser() {
        var detailData = axios.get(`https://instagram-login-server-zk8d.onrender.com/login?username=${uname}&password=${pword}`)

        detailData.then(function (data) {
            if (data.data == true) {

                Navigate("/landing")

            }
            else {
                setReguser(false)
            }
        })

    }

    return (
        <div className='login_s2'>


            <h1>Log in to Instagram</h1>

            {reguser?"":
            <div className="alertmsg">
                <img  width="20" height="20" src="https://img.icons8.com/ios/50/box-important--v1.png" alt="box-important--v1"/>
                 <p >The login information you entered is incorrect.
                 <a href="">Find your account and log in</a> </p>
            </div>
           }


            <div className='login_field'>

                <div className='inputs'>
                    <input type="text"
                        placeholder='Mobile number,Username or Email address'
                        name="username"
                        onChange={(e) => { setUname(e.target.value) }} />

                    <input type="text"
                        placeholder='Password'
                        name="password"
                        onChange={(e) => {
                            setPword(e.target.value)
                        }} />

                    <button onClick={checkUser}>Log in</button>
                    <p>Forgotten password</p>
                </div>

                <div className='login_type'>
                    <button className='button_1'><img width="25" height="25" src="https://img.icons8.com/color/48/facebook-new.png" alt="facebook-new" />Log in with Facebook</button>
                    <button className='button_2'>Create new account</button>
                    <p><img width="25" height="25" src="https://img.icons8.com/3d-fluency/94/meta.png" alt="meta" />Meta</p>

                </div>

            </div>

        </div>
    )
}
export default Inputs