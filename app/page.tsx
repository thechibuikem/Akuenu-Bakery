import Hero from "./components/Hero"
import {type Product } from "./components/products"
import Products from "./components/products"
import DiscountBar from "./components/discountBar"
import CarouselSection from "./components/testimonials"
import Footer from './components/Footer'

function page() {
const featuredProducts:Partial<Product>[] = [
{name:"yoghurt",
  image:"/heroBanner.jpg",
  price : 100
},
{name:"yoghurt",
  image:"/heroBanner.jpg",
  price : 100
},
{name:"yoghurt",
  image:"/heroBanner.jpg",
  price : 100
},
{name:"yoghurt",
  image:"/heroBanner.jpg",
  price : 100
},
{name:"yoghurt",
  image:"/heroBanner.jpg",
  price : 100
}
]

return (
<>
<Hero/>
<Products sectionName="Featured Products" productsArray={featuredProducts} sectionId="#featuredProducts" />
<DiscountBar/>
<Products sectionName="Popular Products" productsArray={featuredProducts} sectionId="popularProducts" />
<CarouselSection/>
<Footer/>
</>
  )
}

export default page