import "../aboutus/aboutsection.css"
import ButtonAbout from "../buttons/button"
import imageabout from "../image/aboutimage.avif"

import 'animate.css'
function Aboutsection(){
    return(
        <>
        <section id="about-us" className="py-5 bg-light">
            <div className="container mt-4" style={{height:'100vh'}}>
        <h1 className="text-center">About Us</h1>
        
            <div className="row" style={{marginTop:"120px"}}>
                <div className="col-md-3 animate__animated animate__backInLeft">
                <img src={imageabout} alt="" style={{width:"400px" , height:"350px"}}/>
            </div>
            <div className="col-md-2"></div>

            <div className="col-md-7 animate__animated animate__backInRight">
                <h3 className="mb-4 fs-2">About Us</h3>
                <p style={{lineHeight:"26px" , width:"89%"}}>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Accusantium vitae praesentium similique. Tempore animi consequatur qui autem dolor, distinctio eligendi at! Vitae nesciunt, molestiae neque atque qui officiis quod perferendis ut aspernatur? Sunt fuga amet perspiciatis placeat nisi quibusdam ratione cum incidunt ducimus totam, perferendis possimus at nobis voluptatibus laboriosam velit, praesentium doloribus. Delectus quaerat natus omnis deleniti eligendi dolore quos, est atque quod tempora ipsum minima, quia quis consequuntur veritatis reprehenderit eaque temporibus aspernatur provident esse, a quibusdam iste laborum? Maxime unde earum laboriosam sunt delectus illum veniam! Nesciunt ipsam dolor corrupti nemo dicta explicabo velit labore, distinctio tenetur.</p>
                <ButtonAbout/>
            </div>


            </div>


        </div>
        </section>
        </>
    )
}
export default Aboutsection

