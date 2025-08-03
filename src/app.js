import Navbar from "./components/navbar"
import Categories from "./components/categories"
import Sales from "./components/sales"
import Recommend from "./components/recommended"
import Topics from "./components/topics"
import Pop from "./components/pop"
import Footer from "./components/footer"
function App()
{
    return(
        <div>
        <Navbar></Navbar>
        <Categories></Categories>
        <Sales></Sales>
        <Recommend></Recommend>
        <Topics></Topics>
        <Pop></Pop>
        <Footer></Footer>
        </div>
    )
}

export default App