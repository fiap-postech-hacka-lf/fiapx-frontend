import { act, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

describe('main', () => {
  it('monta o app no elemento #root', async () => {
    const raiz = document.createElement('div')
    raiz.id = 'root'
    document.body.appendChild(raiz)

    await act(() => import('./main.tsx'))

    expect(screen.getByRole('heading', { name: 'FIAP X' })).toBeInTheDocument()
  })
})
