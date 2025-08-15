import Aboutssection from "./aboutus/aboutsection";
import Blog from "./BLOG/blog";
import Herosection from "./herosection/hero";
import Productsection from "./product/producutsectio";



export  default function  HomapageSections(){
    return(
<>
<Herosection/>
<Aboutssection/>
<Blog/>
<Productsection/>

</>

    )
}