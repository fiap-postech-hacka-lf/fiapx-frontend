import { MantineProvider } from '@mantine/core'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App.tsx'

describe('App', () => {
  it('mostra o título e o botão de envio', () => {
    render(
      <MantineProvider>
        <App />
      </MantineProvider>,
    )

    expect(screen.getByRole('heading', { level: 1, name: 'FIAP X' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /enviar vídeo/i })).toBeDisabled()
  })
})
