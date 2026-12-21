'use client';

import React from 'react';

export type PropsT = {
  code: string;
};

let lastDiagramId = 0;

export const MermaidDiagram = (props: PropsT) => {
  const [svg, setSvg] = React.useState<string>();
  const [error, setError] = React.useState<string>();

  React.useEffect(() => {
    let isCancelled = false;
    const id = `mermaid-diagram-${++lastDiagramId}`;

    const render = async () => {
      // Mermaid is large, so it is only loaded by the pages that show a diagram.
      const mermaid = (await import('mermaid')).default;
      mermaid.initialize({ startOnLoad: false, theme: 'default' });
      try {
        const result = await mermaid.render(id, props.code.trim());
        if (!isCancelled) setSvg(result.svg);
      } catch (e) {
        if (!isCancelled) setError(String(e));
      }
    };
    render();

    return () => {
      isCancelled = true;
    };
  }, [props.code]);

  if (error) {
    return <pre className="MermaidDiagram MermaidDiagram--error">{error}</pre>;
  }

  return (
    <div
      className="MermaidDiagram flex justify-center overflow-x-auto my-4"
      style={{ minHeight: svg ? undefined : '200px' }}
      dangerouslySetInnerHTML={svg ? { __html: svg } : undefined}
    />
  );
};
