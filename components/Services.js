import styles from '../styles/scss/service.module.scss';
import ServiceCard from './ServiceCard';

function Services({services}) {
    return (
        <div className={styles.servicesListWrapper}>
            <div className={styles.sectionTitle}>
                <h4>Services</h4>
            </div>
            <div className={styles.servicesList}>
            {
                services.map(Service => (
                    <ServiceCard key={Service.sys.id} Service={Service}/>
                ))
            }
        </div>
      </div>
    )
}

export default Services