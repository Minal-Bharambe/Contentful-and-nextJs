import Link from 'next/link'
import Image from 'next/image'
import styles from '../styles/scss/service.module.scss';

function ServiceCard({Service}) {
    // const {title, description} = Service.fields
    return (
        
        <div className={styles.card}>
            <div style={{ height: "40px", width: "40px", margin: "0 auto" }}>
                <Image
                    src={'https:' + Service.fields.icon.fields.file.url}
                    width={Service.fields.icon.fields.file.details.image.width} 
                    height={Service.fields.icon.fields.file.details.image.height}
                />
            </div>
            <div className='content'>
                <div className='info'>
                    <h6 className={styles.title}>{Service.fields.title}</h6>
                    <p className={styles.description}>{Service.fields.icon.fields.description}</p>
                </div>
            </div>
        </div>
    )
}

export default ServiceCard