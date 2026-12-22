import CodeBlock from '../components/CodeBlock.astro';
import ProseHeading from '../components/ProseHeading.astro';
import ProseTable from '../components/ProseTable.astro';

/** 文章和项目案例共用的 MDX 元素。 */
export const mdxComponents = { pre: CodeBlock, h2: ProseHeading, table: ProseTable };
