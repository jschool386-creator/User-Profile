import TopBar from '../components/TopBar';
import ProfileCard from '../components/ProfileCard';
import './Home.css';
import PeopleSection from '../components/PeopleSelection';

export default function Home() {
    return (
        <div className="app">
            <TopBar />
            
            <div className="layout">
                <div className="feed">
                    <h1 className="welcome">Welcome to Bruincord!</h1>
                    <ProfileCard />
                    <PeopleSection />
                </div>

            </div>
        </div>
    );
}