import react from "react"
// section2.jsx
import "../css/section2.css";

function Section2() {
  return (
    <div className="outer">
        <div className="f">
         <p className="p1">About Horizon</p>
         <p className="p2">At Horizon, we don't just play tennis - we live it. Since 2021.
         our club has been a home for players of all levels, from eager
         beginners to seasoned pros.</p>
        </div>
        <br />
        <div className="s">
            <div className="a1">
                <img src="/a.png" alt="" />
            </div>
            <div className="a1">
                <img src="https://tse2.mm.bing.net/th/id/OIP.ipvcFozz0LFjLUIEYbemuAAAAA?cb=ucfimg2&ucfimg=1&w=400&h=600&rs=1&pid=ImgDetMain&o=7&rm=3" alt="" />
                <h1>Private & Group Lesson</h1>
            </div>
            <div className="a1">
                <img src="/b.png" alt="" />
            </div>  
        </div>
        <div className="t">
            <h2>A few more facts about us in numbers</h2>
        </div>
        <div className="p">
            <div className="b1">
                <h1>12 000+</h1>
                <h3>Hours of play annually</h3>
            </div>
            <div className="b1">
                <h1>89%</h1>
                <h3>Player Retention Rote</h3>
            </div>
            <div className="b1">
                <h1>1,200+</h1>
                <h3>Active Members</h3>
            </div>
            <div className="b1">
                <h1>125+</h1>
                <h3>Annual Toumomants</h3>
            </div>
        </div>
    </div>
    
  );
}

export default Section2;
