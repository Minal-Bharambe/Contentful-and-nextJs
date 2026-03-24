import Link from 'next/link'
import Image from 'next/image'
import styles from '../styles/scss/service.module.scss';

function HeroBanner({resBanner}) {
    console.log("resbanner",{resBanner})
    const {title,link,bannner,description} = resBanner[0].fields
    return ( 
        <div className={styles.heroBanner}>
            <div className={styles.heroBannerWrapper}>
                <Image
                    src={'https:' + bannner.fields.file.url}
                    width={bannner.fields.file.details.image.width} 
                    height={bannner.fields.file.details.image.height}
                />
            </div>
            <div className={styles.content}>
                <div className={styles.info}>
                    <h1 className={styles.title}>{title}</h1>
                    <p className={styles.description}>{description}</p>
                </div>
                {/* <div className={styles.actions}> 
                    <Link href={'/rooms/' + link}><a>OUR ROOMS</a></Link>
                </div> */}
            </div>
        </div>
    )
}
export default HeroBanner