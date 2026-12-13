import Hero from '../components/Hero'
import Categories from '../components/Categories'
import NewArrivals from '../components/NewArrivals'
import Reveal from '../components/Reveal'

function Home() {
  return (
    <main>
      <Hero />
      <Reveal>
        <Categories />
      </Reveal>
      <Reveal>
        <NewArrivals />
      </Reveal>
    </main>
  )
}

export default Home