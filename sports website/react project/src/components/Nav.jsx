import react from "react"
import "../css/Nav.css"
function Nav(){
    return(
    <div className="navbar">
      <div className="a">
       Horizon Courts
      </div>
      <div className="b">
      <a href="">About us</a>
      <a href="">Services</a>
      <a href="">Coaches</a>
      <a href="">Events</a>
      <a href="">Contacts</a>
      </div>
      <div className="c">
      book now <i class="ri-arrow-right-up-long-fill"></i>
      </div>
    </div>
    )
}

export default Nav;