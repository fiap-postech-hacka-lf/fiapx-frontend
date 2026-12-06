import { Button, Container, Stack, Text, Title } from '@mantine/core'

export default function App() {
  return (
    <Container size="sm" py="xl">
      <Stack align="center">
        <Title order={1}>FIAP X</Title>
        <Text>Processamento de vídeos: envie um vídeo e receba os frames em um zip.</Text>
        <Button disabled>Enviar vídeo (em breve)</Button>
      </Stack>
    </Container>
  )
}
