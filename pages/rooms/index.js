import { createClient } from "contentful"
import FeaturedRooms from "../../components/FeaturedRooms";
import React, {useState, useEffect} from "react"

const client = createClient({
    space: process.env.CONTENTFUL_SPACE_ID,
    accessToken: process.env.CONTENTFUL_ACCESS_KEY,
});

export async function getStaticProps() {
    const {items} = await client.getEntries({
        content_type: 'rooms',
        // content_type: 'featuredRooms'
    })
 
    console.log(items);
    return {
        props: { rooms: items}
    }
}

export function RoomList({rooms}) {
    console.log("rooms",rooms)
  return (
    <div>
       <FeaturedRooms  resRooms={rooms}/>
        
    </div>

  )
}

export default RoomList