import Section from '@/components/styleGuide/Section';
import Button from '@/components/ui/base/Button';
import Grid from '.';

export default function GridStory() {
  return (
    <>
      <Section heading="Colunas responsivas">
        <Grid columns={{ xs: 1, md: 2, lg: 3 }}>
          <Grid.Item>
            <Button>Item 1</Button>
          </Grid.Item>
          <Grid.Item>
            <Button>Item 2</Button>
          </Grid.Item>
          <Grid.Item>
            <Button>Item 3</Button>
          </Grid.Item>
        </Grid>
      </Section>
      <Section heading="Largura mínima dos itens">
        <Grid minColumnWidth={300} gap="md">
          <Grid.Item>
            <Button>Item 1</Button>
          </Grid.Item>
          <Grid.Item>
            <Button>Item 2</Button>
          </Grid.Item>
          <Grid.Item>
            <Button>Item 3</Button>
          </Grid.Item>
        </Grid>
      </Section>
      <Section heading="Lista: ul e li">
        <Grid as="ul" columns={{ xs: 1, md: 2 }}>
          <Grid.Item>
            <Button>Item 1</Button>
          </Grid.Item>
          <Grid.Item>
            <Button>Item 2</Button>
          </Grid.Item>
        </Grid>
      </Section>
      <Section heading="Div e itens div">
        <Grid as="div" columns={{ xs: 1, md: 2 }}>
          <Grid.Item>
            <Button>Item 1</Button>
          </Grid.Item>
          <Grid.Item>
            <Button>Item 2</Button>
          </Grid.Item>
        </Grid>
      </Section>
    </>
  );
}
