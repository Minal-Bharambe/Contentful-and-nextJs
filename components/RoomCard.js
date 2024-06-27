import Link from 'next/link'
import Image from 'next/image'
import styles from '../styles/scss/service.module.scss';

function RoomCard({rooms}) {
    const {pageLink,price,title} = rooms.fields
    return ( 
        <div className={styles.card}>
            <div className={styles.imageContainer} style={{ height: "225px", width: "400px", margin: "0 auto" }}>
                <Image
                    src={'https:' + rooms.fields.thumbnail.fields.file.url}
                    width={rooms.fields.thumbnail.fields.file.details.image.width} 
                    height={rooms.fields.thumbnail.fields.file.details.image.height}
                />
            </div>
            <div className={styles.content}>
                <div className={styles.info}>
                    <h4 className={styles.title}>{title}</h4>
                    <p className={styles.price}>{price}</p>
                </div>
            </div>
            <div className={styles.actions}> 
                <Link href={'/rooms/' + pageLink}><a className={styles.featureButton}>Feature</a></Link>
            </div>
        </div>
    )
}
export default RoomCard