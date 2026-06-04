function Footer(){

    const footerArr = ["Meta","About","Blog","Jobs","Help","API","Privacy","Terms","Locations","Popular","Instagram Lite","Meta AI","Threads","Contact uploading and non - users","Meta Verified"]

    return(
        <div className='footer'>
        <div className='footer_s1'>
        {
          footerArr.map(function(data,index){
            return(<p key={index+1}>{data}</p>)
          })
        }
        </div>
        <div className='footer_s2'>
              <p>English(UK)</p>
              <p>© 2026 Instagram from Meta</p>
        </div>

      </div>
    )
}
export default Footer