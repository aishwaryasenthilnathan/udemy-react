import c1 from "../assets/image/c1.jpg"
import c2 from "../assets/image/c2.jpg"
import c3 from "../assets/image/c3.jpg"
import c4 from "../assets/image/c4.jpg"


function Recommend(){
    return(
        <div class="recommended">
        <h1 class="recommended_title">Recommended for you</h1>
        <p>Pick the best fit</p>
        <div class="recommended_con">
            <div class="course-card">
                <img src={c1}></img>
                <h3>2025Python Data Visaulisazion Masterclass</h3>
                <p>col steele</p>
                <p>4.8⭐⭐⭐⭐</p>
                <p>499 <del>999</del></p>
            </div>

            <div class="course-card">
                <img src={c2}></img>
                <h3>Web Developoment Bootcamp 2023|Advance</h3>
                <p>col steele</p>
                <p>3.2⭐⭐⭐</p>
                <p>499 <del>999</del></p>
            </div>

            <div class="course-card">
                <img src={c3}></img>
                <h3>Master UI/UX Designing with figma</h3>
                <p>col steele</p>
                <p>4.8⭐⭐⭐⭐</p>
                <p>499 <del>999</del></p>
            </div>

            <div class="course-card">
                <img src={c4}></img>
                <h3>Basic to Advance Java core Training</h3>
                <p>col steele</p>
                <p>4.8⭐⭐⭐⭐</p>
                <p>499 <del>999</del></p>
            </div>
        </div>

    </div>
    )
}

export default Recommend