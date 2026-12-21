import Header from './componentes/layout/Header'
import Hero from './componentes/secoes/Hero'
import BuenosAiresCompleta from './componentes/secoes/BuenosAiresCompleta'
import Passeios from './componentes/secoes/Passeios'
import Brasil from './componentes/secoes/Brasil'
import Cruzeiros from './componentes/secoes/Cruzeiros'
import Internacional from './componentes/secoes/Internacional'
import Diferenciais from './componentes/secoes/Diferenciais'
import PorQueEscolher from './componentes/secoes/PorQueEscolher'
import Depoimentos from './componentes/secoes/Depoimentos'
import CtaBanner from './componentes/secoes/CtaBanner'
import BudgetForm from './componentes/secoes/BudgetForm'
import Footer from './componentes/layout/Footer'
import FloatingWhatsApp from './componentes/layout/FloatingWhatsApp'
import ProdutoPagina from './passeios/ProdutoPagina'
import Carrinho from './passeios/Carrinho'
import Checkout from './passeios/Checkout'
import MinhaReserva from './passeios/MinhaReserva'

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
