import react from "react"
// section3.jsx
import "../css/section3.css";

function Section3() {
  return (
    <section class="services">
  <div class="services-left">
    <span class="pill">Services</span>

    <p class="desc">
      Explore our full range of coaching, training, and tennis experiences.
      From first serve to match point – we've got the right program for you.
    </p>

    <button class="btn">Explore More</button>
  </div>

  <div class="services-right">
    <div class="card big">
      <span class="tag">Training Programs</span>
      <p>Program designed for all<br />ages and abilities.</p>
      <img src="/y.jpg" alt="" />
    </div>

    <div class="card small">
      <span class="tag">Training Programs</span>
      <p>Program designed for all<br />ages and abilities.</p>
      <img src="/z.jpg" alt="" />
    </div>
  </div>
</section>

  );
}

export default Section3;
