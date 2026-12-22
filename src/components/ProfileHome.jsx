import ProfileChild from "./ProfileChild"
import Akan from '../assets/Band.jpg';
export default
function profileHome() {
    return(
       
         <div>
            <ProfileChild
            img={Akan}

            name="Akaninyene Thompson"

            bio="A web developer, a student of Federal University of Technology Owerri, Imo State,400level from the department of telecommunications Engineering, School of Electrical system Engineering and technology(SESET),."

            phoneNumber="09133914118"
            Email="akaninyenethompson@gmail.com"
            profession="Engineering"
            />
           
        
       </div> 
       
    )
}