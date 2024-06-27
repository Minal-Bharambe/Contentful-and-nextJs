import styles from '../styles/scss/service.module.scss';
import RoomCard from './RoomCard';

function FeaturedRooms({resRooms}) {
    return (
        <div className={styles.FeaturedRoomWrapper}>
            <div className={styles.sectionTitle}>
                <h4>Featured Rooms</h4>
            </div>
            <div className={styles.roomList}>
            {
                resRooms.map(rooms => (
                    <RoomCard key={rooms.sys.id} rooms={rooms}/>
                ))
            }
        </div>
    </div>
    )
}

export default FeaturedRooms