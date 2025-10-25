import EventCard from '@/components/EventCard'
import Explore from '@/components/Explore'
import { events } from '@/lib/constants'
import { time } from 'console'

/*const events = [
  {
    image: '/images/event1.png',
    title: 'Tech Conference 2024',
    slug: 'tech-conference-2024',
    location: 'New York, NY',
    date: '2024-09-15',
    time: '10:00 AM',
  },
  {
    image: '/images/event2.png',
    title: 'JavaScript Summit',
  },
  
]*/

const page = () => {
  return (
 <section>
    <h1 className='text-center'>The Hub for Every Dev <br/> Event You Can´t Miss</h1>
    <p className='text-center mt-5'>Hacktons, MeetUp, and Conferences, All in One</p>
    <Explore />
    <div className='mt-20 space-x-7'>
      <h3>Featured Events</h3>
      <ul className='events'>
       {events.map((event)=>(
        <ul key={event.title} >
          <EventCard {...event}/>
        </ul>
       ))}
       

      </ul>

    </div>
 </section>
  )
}

export default page