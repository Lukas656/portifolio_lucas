
import { skillGroups } from "@/data/profile";

export type TechnologyCategory =
  | "Front-end"
  | "Componentes & UI"
  | "Integrações & qualidade";

type TechnologyMetadata = {
  id: string;
  description: string;
  position: {
    x: number;
    y: number;
  };
  connections: string[];
};

const technologyMetadata: Record<string, TechnologyMetadata> = {
  "React.js": {
    id: "react",
    description: "Criação de interfaces e componentes reutilizáveis.",
    position: { x: 45, y: 43 },
    connections: ["next", "typescript", "javascript", "storybook"],
  },
  "Next.js": {
    id: "next",
    description: "Aplicações web com recursos modernos de renderização.",
    position: { x: 28, y: 18 },
    connections: ["react", "typescript", "tailwind"],
  },
  TypeScript: {
    id: "typescript",
    description: "Tipagem estática e maior previsibilidade no código.",
    position: { x: 68, y: 19 },
    connections: ["react", "next", "javascript", "node"],
  },
  JavaScript: {
    id: "javascript",
    description: "Linguagem fundamental para desenvolvimento web.",
    position: { x: 17, y: 53 },
    connections: ["react", "typescript", "angular"],
  },
  AngularJS: {
    id: "angular",
    description: "Conhecimentos em desenvolvimento com AngularJS.",
    position: { x: 10, y: 78 },
    connections: ["javascript"],
  },
  "Design Systems": {
    id: "design-systems",
    description: "Construção de sistemas visuais consistentes e escaláveis.",
    position: { x: 78, y: 43 },
    connections: ["storybook", "ui-ux", "tailwind", "responsive-css"],
  },
  Storybook: {
    id: "storybook",
    description: "Desenvolvimento e documentação de componentes isolados.",
    position: { x: 57, y: 64 },
    connections: ["react", "design-systems", "typescript"],
  },
  "UI/UX": {
    id: "ui-ux",
    description: "Experiência do usuário e qualidade das interfaces.",
    position: { x: 92, y: 64 },
    connections: ["design-systems", "responsive-css"],
  },
  "Tailwind CSS": {
    id: "tailwind",
    description: "Estilização de interfaces com classes utilitárias.",
    position: { x: 43, y: 83 },
    connections: ["next", "design-systems", "responsive-css"],
  },
  "CSS responsivo": {
    id: "responsive-css",
    description: "Interfaces adaptáveis a diferentes dispositivos.",
    position: { x: 82, y: 84 },
    connections: ["design-systems", "ui-ux", "tailwind"],
  },
  "APIs REST": {
    id: "rest-apis",
    description: "Integração entre aplicações e serviços externos.",
    position: { x: 25, y: 35 },
    connections: ["headless-cms", "node", "typescript"],
  },
  "Headless CMS": {
    id: "headless-cms",
    description: "Consumo e gerenciamento de conteúdo desacoplado.",
    position: { x: 12, y: 23 },
    connections: ["rest-apis", "liferay"],
  },
  "Liferay 7.4": {
    id: "liferay",
    description: "Desenvolvimento e integração com plataformas CMS.",
    position: { x: 8, y: 42 },
    connections: ["headless-cms", "rest-apis"],
  },
  Git: {
    id: "git",
    description: "Versionamento e colaboração no desenvolvimento.",
    position: { x: 62, y: 94 },
    connections: ["node", "javascript"],
  },
  "Node.js": {
    id: "node",
    description: "Execução de JavaScript no ambiente de servidor.",
    position: { x: 88, y: 25 },
    connections: ["rest-apis", "typescript", "mongodb", "git"],
  },
  mongodb: {
    id: "mongodb",
    description: "Banco de dados orientado a documentos.",
    position: { x: 94, y: 42 },
    connections: ["node"],
  },
};

// A lista de tecnologias continua vindo do profile.ts.
// Assim, não mantemos duas fontes independentes de habilidades.

export const technologyNodes = skillGroups.flatMap((group) =>
  group.skills.map((name) => {
    const metadata = technologyMetadata[name];

    if (!metadata) {
      throw new Error(
        `Tecnologia "${name}" sem configuração em technology-network.ts`
      );
    }

    return {
      ...metadata,
      name,
      category: group.title as TechnologyCategory,
    };
  })
);

// Conexões sem duplicação: A → B e B → A geram uma única linha.
const connectionKeys = new Set<string>();

export const technologyConnections = technologyNodes.flatMap((node) =>
  node.connections.flatMap((targetId) => {
    const target = technologyNodes.find((item) => item.id === targetId);

    if (!target) {
      throw new Error(
        `Conexão inválida: ${node.id} → ${targetId}`
      );
    }

    const key = [node.id, targetId].sort().join("--");

    if (connectionKeys.has(key)) {
      return [];
    }

    connectionKeys.add(key);

    return [{
      id: key,
      source: node.id,
      target: targetId,
    }];
  })
);
