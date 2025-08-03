function Navbar(){
  return(
    <div class="nav">
        <div class="nav_s1">
            <h1 class="nav_s1_title">Udemy</h1>
        </div>
        <div class="nav_s2">
            <i class="fa-solid fa-magnifying-glass"></i>
            <input placeholder="search for anything here. Tech, Business,Art..."></input>
        </div>
        <div class="nav_s3">
            <p>Trending Courses</p>
            <div class="mylean">
                <p>My Leaning</p>
                <div class="mylean-pop">
                    <p> You don't purchase anything yet</p>
                </div>
            </div>    
            <i class="fa-solid fa-cart-shopping" style={{color: "#050505;"}}></i>
            <i class="fa-solid fa-bell" style={{color: "#0d0d0d;"}}></i>
            <i class="fa-solid fa-user" style={{color: "#000000;"}}></i>
        </div>
        <div class="nav_s4">
            <i class="fa-solid fa-bars"></i>
        </div>

    </div>
  )
  
}
export default Navbar