import { createClient } from "contentful"
import FeaturedRooms from "../components/FeaturedRooms";
import Services from "../components/Services";
import HeroBanner from "../components/HeroBanner";

export async function getStaticProps() {
  const client = createClient({
    space: process.env.CONTENTFUL_SPACE_ID,
    accessToken: process.env.CONTENTFUL_ACCESS_KEY,
  });
  const res = await client.getEntries({content_type: 'services'})
  const resRooms = await client.getEntries({content_type: 'rooms'})
  const resFeaturedRooms = await client.getEntries({content_type: 'featuredRooms'})
  const resBanner = await client.getEntries({content_type: 'heroBanner'})
  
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
    }
  }
}
export default function Recipes({services, featuredRooms, resRooms, resBanner}) {
  console.log(services, featuredRooms, resRooms, resBanner)
  return (
    <div>
      <HeroBanner resBanner={resBanner}/>
      <Services services={services}/>
      <FeaturedRooms  resRooms={resRooms}/>
    </div>
  )
}