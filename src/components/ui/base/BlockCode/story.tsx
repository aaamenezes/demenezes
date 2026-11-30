import Section from '@/components/styleGuide/Section';
import BlockCode from '@/components/ui/base/BlockCode';

export default function CodeStory() {
  const htmlExample = `<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Document</title>
  </head>
  <body>
    <h1>Hello, World!</h1>
  </body>
</html>`;

  const cssExample = `body {
  font-family: 'Inter', sans-serif;
  background-color: #f0f0f0;
  color: #333;
}

h1 {
  color: #0070f3;
}`;

  const jsExample = `function greet(name) {
  return \`Hello, \${name}!\`;
}

console.log(greet('World'));`;

  return (
    <>
      <Section heading="HTML">
        <BlockCode language="html">{htmlExample}</BlockCode>
      </Section>
      <Section heading="CSS">
        <BlockCode language="css">{cssExample}</BlockCode>
      </Section>
      <Section heading="JavaScript">
        <BlockCode language="javascript">{jsExample}</BlockCode>
      </Section>
    </>
  );
}
