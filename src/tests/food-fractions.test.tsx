import { useState } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { DragFractionActivity } from '../components/DragFractionActivity'
import { FoodFractionModel } from '../components/FoodFractionModel'

function PizzaHarness() {
  const [selected, setSelected] = useState<number[]>([])
  return <DragFractionActivity food="pizza" denominator={4} targetNumerator={3} selected={selected} onChange={setSelected} reducedMotion />
}

describe('gerçek yaşam kesir modelleri', () => {
  it('tek parçalı daire nesnesini tam bir bütün olarak çizer', () => {
    const { container } = render(<FoodFractionModel food="pizza" denominator={1} selected={[0]} reducedMotion />)
    expect(container.querySelectorAll('circle').length).toBeGreaterThanOrEqual(5)
    expect(screen.getAllByLabelText(/toplam 1 eş parça/).length).toBeGreaterThan(0)
  })

  it('sürükle-bırak görevinin dokunma alternatifiyle 3/4 oluşturur', async () => {
    const user = userEvent.setup()
    render(<PizzaHarness />)

    await user.click(screen.getByRole('button', { name: /1\. pizza dilimi, tabağa taşı/ }))
    await user.click(screen.getByRole('button', { name: /2\. pizza dilimi, tabağa taşı/ }))
    await user.click(screen.getByRole('button', { name: /3\. pizza dilimi, tabağa taşı/ }))

    expect(screen.getByText('Hedef tamam: 3/4')).toBeInTheDocument()
    expect(screen.getByLabelText('Hedef tabak. 3/4 tamamlandı.')).toBeInTheDocument()
  })

  it('bir pizza dilimini bırakma alanına sürükleyerek taşır', () => {
    render(<PizzaHarness />)

    fireEvent.drop(screen.getByLabelText('Hedef tabak. 0/4 tamamlandı.'), {
      dataTransfer: { getData: () => '0' },
    })

    expect(screen.getByLabelText('Hedef tabak. 1/4 tamamlandı.')).toBeInTheDocument()
  })

  it('nesne parçaları klavyeyle seçilebilir', () => {
    const onToggle = vi.fn()
    render(<FoodFractionModel food="chocolate" denominator={4} selected={[]} onToggle={onToggle} reducedMotion />)

    fireEvent.keyDown(screen.getByRole('button', { name: /1\. çikolata parçası/ }), { key: 'Enter' })
    expect(onToggle).toHaveBeenCalledWith(0)
  })
})
