import Header from './components/Header'
import Hero from './components/Hero'
import BuenosAiresCompleta from './components/BuenosAiresCompleta'
import Passeios from './components/Passeios'
import Brasil from './components/Brasil'
import Cruzeiros from './components/Cruzeiros'
import Internacional from './components/Internacional'
import Diferenciais from './components/Diferenciais'
import PorQueEscolher from './components/PorQueEscolher'
import Depoimentos from './components/Depoimentos'
import CtaBanner from './components/CtaBanner'
import BudgetForm from './components/BudgetForm'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import ProdutoPagina from './components/ProdutoPagina'
import Carrinho from './components/Carrinho'
import Checkout from './components/Checkout'
import MinhaReserva from './components/MinhaReserva'

export default function App() {
  return (
    <div className="overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <BuenosAiresCompleta />
        <Passeios />
        <Brasil />
        <Cruzeiros />
        <Internacional />
        <Diferenciais />
        <PorQueEscolher />
        <Depoimentos />
        <CtaBanner />
        <BudgetForm />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <ProdutoPagina />
      <Carrinho />
      <Checkout />
      <MinhaReserva />
    </div>
  )
}
