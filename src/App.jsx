import CardList from "./components/cardList/CardList"
import Footer from "./components/footer/Footer"
import Header from "./components/header/Header"
import HeaderNav from "./components/headerNav/HeaderNav"
import Logo from "./components/logo/Logo"
import NavLink from "./components/navLink/NavLink"
import "./App.css"

const App = () => {
  return (
    <div className="container">
      <Header>
        <Logo />
        <HeaderNav>
          <NavLink>О нас</NavLink>
          <NavLink>Новости</NavLink>
          <NavLink>Услуги</NavLink>
          <NavLink>Контакты</NavLink>
        </HeaderNav>
      </Header>
      <CardList />
      <Footer />
    </div>
  )
}
export default App