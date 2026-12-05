import { Icon } from '../../components/ui/Icon'

/**
 * Aviso fixo no topo do cardápio: o site é só para consulta e o pedido é feito com o atendente.
 * Fica logo abaixo da busca, antes das categorias, para ser lido assim que a página abre.
 */
export function OrderNotice({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <p className="flex items-center gap-2 rounded-xl bg-sol-100 px-3 py-2 text-sm font-semibold text-tinta-900 ring-1 ring-sol-500">
        <Icon name="bell" className="size-4 shrink-0 text-brasa-700" />
        Para pedir, chame um atendente.
      </p>
    )
  }
  return (
    <aside aria-label="Como fazer o pedido" className="flex animate-fade-in items-center gap-3 rounded-2xl bg-sol-100 p-4 shadow-sm ring-1 ring-sol-500">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brasa-600 text-white shadow-sm" aria-hidden="true">
        <Icon name="bell" className="size-6" />
      </span>
      <div className="min-w-0">
        <p className="text-base font-extrabold leading-tight text-tinta-900">Para fazer seu pedido, chame um atendente</p>
        <p className="mt-0.5 text-sm text-tinta-700">Este cardápio é só para consulta.</p>
      </div>
    </aside>
  )
}
