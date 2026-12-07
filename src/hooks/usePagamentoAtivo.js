import { useEffect, useState } from 'react'
import { buscarConfig } from '../lib/pagamento'

/** true quando o Mercado Pago ou o PayPal já estão configurados no servidor. */
export function usePagamentoAtivo() {
  const [ativo, setAtivo] = useState(false)
  useEffect(() => {
    let vivo = true
    buscarConfig()
      .then((c) => vivo && setAtivo(Boolean(c.mercadoPago || c.paypal)))
      .catch(() => vivo && setAtivo(false))
    return () => {
      vivo = false
    }
  }, [])
  return ativo
}
