import { createClient } from "contentful"
import FeaturedRooms from "../components/FeaturedRooms";
import Services from "../components/Services";
import HeroBanner from "../components/HeroBanner";
import ResortTestimonial from "../components/ResortTestimonial";
export async function getStaticProps() {
  const client = createClient({
    space: process.env.CONTENTFUL_SPACE_ID,
    accessToken: process.env.CONTENTFUL_ACCESS_KEY,
  });
  const res = await client.getEntries({content_type: 'services'})
  const resRooms = await client.getEntries({content_type: 'rooms'})
  const resFeaturedRooms = await client.getEntries({content_type: 'featuredRooms'})
  const resBanner = await client.getEntries({content_type: 'heroBanner'})
  const resTestimonial = await client.getEntries({content_type: 'testimonial'})
// text = tile -> symbol(single line)
// text=> slug -> uniq and required -> symbol(slug)
// media -> thumnail
// media -> featured image 
// text -> list -> appearance (choose which one is requiered)
// descirption -> rich text
  return {
    props: {
      services: res.items,
      resRooms: resRooms.items,
      resBanner: resBanner.items,
      featuredRooms: resFeaturedRooms.items,
      resTestimonial: resTestimonial.items
    }
  }
}
export default function Resort({services, featuredRooms, resRooms, resBanner, resTestimonial}) {
  console.log(services, featuredRooms, resRooms, resBanner, resTestimonial);
  return (
    <div>
      <HeroBanner resBanner={resBanner}/>
      <Services services={services}/>
      <FeaturedRooms  resRooms={resRooms}/>
      <ResortTestimonial resTestimonial={resTestimonial}/>
    </div>
  )
}
//style as object => styled component, taiwind, 
//performance => upgrade next 12+, app router, data fetching on component level logic. 
