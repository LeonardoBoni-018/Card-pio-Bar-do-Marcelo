import { render, screen } from '@testing-library/react'
import { OrderNotice } from './OrderNotice'

describe('OrderNotice', () => {
  it('avisa que o pedido é feito com o atendente', () => {
    render(<OrderNotice />)
    const aviso = screen.getByRole('complementary', { name: 'Como fazer o pedido' })
    expect(aviso).toHaveTextContent('Para fazer seu pedido, chame um atendente')
    expect(aviso).toHaveTextContent('Este cardápio é só para consulta.')
  })

  it('versão curta (janela do item)', () => {
    render(<OrderNotice compact />)
    expect(screen.getByText('Para pedir, chame um atendente.')).toBeInTheDocument()
  })
})
