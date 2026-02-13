import PersonCard from './PersonCard';

export default function PeopleSection() {
    return (
        <div className="peopleSection">
            <h2>People you may know:</h2>

            <div className="peopleGrid">
                <PersonCard />
                <PersonCard />
                <PersonCard />
            </div>
        </div>
    );
}