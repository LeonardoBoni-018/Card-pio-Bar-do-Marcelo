import { Icon } from '../../components/ui/Icon'

/**
 * Aviso de que o pedido é feito com o atendente (o site é só para consulta).
 * - padrão: faixa fina dentro do cabeçalho fixo, então continua visível enquanto o cliente rola;
 * - compact: linha curta dentro da janela de detalhes do item.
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
    <aside aria-label="Como fazer o pedido" className="border-t border-sol-500/60 bg-sol-100">
      <p className="mx-auto flex h-9 max-w-3xl items-center justify-center gap-2 px-4 text-sm font-extrabold text-tinta-900">
        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brasa-600 text-white" aria-hidden="true">
          <Icon name="bell" className="size-3.5" />
        </span>
        <span className="max-[399px]:hidden">Para fazer seu pedido, chame um atendente</span>
        <span className="min-[400px]:hidden">Para pedir, chame um atendente</span>
      </p>
    </aside>
  )
}
