
import { mockEvents } from "./data/mockEvents"
import { EventCard } from "./components/EventCard"

function App() {

  return <main className="container">
            <h1>Eventisi V2</h1> 
            { <div className="grid">
              {
                    mockEvents.map((e) =>(
                        <EventCard event={e} key={e.id}/>
                    )) 
              }
              </div> }
          </main>
   
}

export default App
