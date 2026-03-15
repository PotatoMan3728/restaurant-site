import Reservation from "../components/Reservation"
import Footer from "../components/Footer"


export default function ReservationPage() {
    return (
        <main>
            <div style={{ paddingTop: "3vh" }} className="bg-white">
                <Reservation />
            </div>
            <Footer />
        </main>
    )
}