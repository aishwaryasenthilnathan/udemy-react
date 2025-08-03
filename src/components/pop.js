import a1 from "../assets/image/a1.jpg"
import a2 from "../assets/image/a2.jpg"
import a3 from "../assets/image/a3.jpg"
import a4 from "../assets/image/a4.jpg"
import a5 from "../assets/image/a5.jpg"
import a6 from "../assets/image/a6.jpg"
import a7 from "../assets/image/a7.jpg"
import a8 from "../assets/image/a8.jpg"

function Pop(){
    return(
        <div class="pop">
        <h1 class="pop_title">Most Popular</h1>
        <p class="pop_sub">Pick the best fiter</p>
        <div class="pop_con">
            <div class="course-card">
                <img src={a1}></img>
                <h3>2025Python Data Visaulisazion Masterclass</h3>
                <p>col steele</p>
                <p>4.8⭐⭐⭐⭐</p>
                <p>499 <del>999</del></p>
            </div>

            <div class="course-card">
                <img src={a2}></img>
                <h3>Web Developoment Bootcamp 2023|Advance</h3>
                <p>col steele</p>
                <p>3.2⭐⭐⭐</p>
                <p>499 <del>999</del></p>
            </div>

            <div class="course-card">
                <img src={a3}></img>
                <h3>Master UI/UX Designing with figma</h3>
                <p>col steele</p>
                <p>4.8⭐⭐⭐⭐</p>
                <p>499 <del>999</del></p>
            </div>

            <div class="course-card">
                <img src={a4}></img>
                <h3>Basic to Advance Java core Training</h3>
                <p>col steele</p>
                <p>4.8⭐⭐⭐⭐</p>
                <p>499 <del>999</del></p>
            </div>

            <div class="course-card">
                <img src={a5}></img>
                <h3>2025Python Data Visaulisazion Masterclass</h3>
                <p>col steele</p>
                <p>4.8⭐⭐⭐⭐</p>
                <p>499<del>999</del></p>
            </div>

            <div class="course-card">
                <img src={a6}></img>
                <h3>Web Developoment Bootcamp 2023|Advance</h3>
                <p>col steele</p>
                <p>3.2⭐⭐⭐</p>
                <p>499 <del>999</del></p>
            </div>

            <div class="course-card">
                <img src={a7}></img>
                <h3>Master UI/UX Designing with figma</h3>
                <p>col steele</p>
                <p>4.8⭐⭐⭐⭐</p>
                <p>499 <del>999</del></p>
            </div>

            <div class="course-card">
                <img src={a8}></img>
                <h3>Basic to Advance Java core Training</h3>
                <p>col steele</p>
                <p>4.8⭐⭐⭐⭐</p>
                <p>499 <del>999</del></p>
            </div>

        </div>

    </div>
    )
}

export default Pop