import AboutUs from "../../components/custom/home/AboutUs"
import ExchangeCoin from "../../components/custom/home/ExchangeCoin"
import HowToBuy from "../../components/custom/home/HowToBuy"
import Stats from "../../components/custom/home/Stats"
import TopSection from "../../components/custom/home/TopSection"
import JoinCommunity from "../../components/custom/joincommunity"

const Home = () => {
  return (
    <div>
      <TopSection />
      <AboutUs/>
      <HowToBuy />
      <Stats />
      <ExchangeCoin />
      <JoinCommunity />
    </div>
  )
}

export default Home