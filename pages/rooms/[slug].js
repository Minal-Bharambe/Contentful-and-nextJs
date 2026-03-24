import { createClient } from "contentful"
import Link from 'next/link'
import Image from 'next/image'
import styles from '../../styles/scss/service.module.scss';

const client = createClient({
    space: process.env.CONTENTFUL_SPACE_ID,
    accessToken: process.env.CONTENTFUL_ACCESS_KEY,
});

export const getStaticPaths = async () => {
    const res = await client.getEntries({
        content_type: 'rooms',
    })

    const paths = res.items.map(item => {
        return {
            params: { slug: item.fields.pageLink}
        }
    })

    return {
        paths,
        fallback: false
    }
}

export async function getStaticProps({params}) {
    const {items} = await client.getEntries({
        content_type: 'rooms',
        'fields.pageLink' : params.slug
    })

    return {
        props: { rooms: items[0]}
    }
}

export default function RoomDetails({rooms}) {
    console.log("rooms", rooms);
    const {heroTitle, thumbnail, pictures, highlight, details, info, pageLink, heroBannerNew} = rooms.fields
    console.log("heroBannerNew", heroBannerNew);
    return (
        <>
            <div className={styles.heroBanner}>
                <div className={styles.heroBannerWrapper}>
                    <Image key={thumbnail.sys.id} 
                        src={'https:' + thumbnail.fields.file.url}
                        width={thumbnail.fields.file.details.image.width} 
                        height={thumbnail.fields.file.details.image.height}
                     />
                </div>
                <div className={styles.content}>
                    <div className={styles.info}>
                        <h1 className={styles.title}>{heroTitle}</h1>
                        <p className={styles.description}>{pageLink}</p>
                    </div>
                </div>
            </div>
            <div className={styles.content}>
            <div className={styles.picturesWrapper}> 
                    {
                        pictures.map(i => (
                            <div style={{ height: "200px", width: "400px" }}>
                                <Image key={i.sys.id} 
                                    src={'https:' + i.fields.file.url}
                                    width={i.fields.file.details.image.width} 
                                    height={i.fields.file.details.image.height}
                                />
                            </div>
                        ))
                    }        
            </div>
          
                <div className={styles.infoWrapper}>
                    <div className={styles.info}>
                        <h6 className={styles.title}>Details</h6>
                        <p className={styles.description}>{details.content[0].content[0].value}</p>
                    </div>
                    <div className={styles.info}>
                        <h6 className={styles.title}>Info</h6>
                        {
                            info.split(/\r?\n/).map(j => (
                                <p>{j}</p>
                            ))
                        }
                    </div>
                </div>
                <div>
                    <ul>
                    {
                        highlight.map(k=>(
                            <li>{k}</li>
                        ))
                    }
                    </ul>
                </div>
            </div>
            {/* <p>{heroBannerNew?.fields?.heroTitle}</p> */}
        </>
    )
}
