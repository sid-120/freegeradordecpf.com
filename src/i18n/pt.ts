export default {
  // Meta
  title: 'Gerador e Validador de CPF/CNPJ Grátis - Gera CPF Válido Online',
  description: 'Gerador de CPF e CNPJ gratuito, rápido e seguro. Gere CPF válido matematicamente com estado de origem (SP, RJ, MG, etc.), valide CPF/CNPJ em tempo real, gerador em massa e exportação CSV. Ferramenta 100% client-side para desenvolvedores e estudantes. Experimente grátis!',

  // Header/Navigation
  nav: {
    home: 'Início',
    generator: 'Gerador',
    validator: 'Validador',
    about: 'Algoritmo',
    aboutUs: 'Sobre Nós',
  },

  // Language switcher
  language: {
    pt: 'Português',
    en: 'English',
    switch: 'Mudar idioma',
  },

  // Hero Section
  hero: {
    title: 'Gerador e Validador de CPF/CNPJ Grátis',
    subtitle: 'Ferramenta gratuita, rápida e segura para desenvolvedores e estudantes. Gere CPF válido matematicamente com estado de origem (SP, RJ, MG, RS, PR, BA, CE, PE, SC, DF), valide CPF/CNPJ em tempo real, gere em massa com exportação CSV. 100% no navegador, sem cadastro.',
    seoTitle: 'Gerador de CPF Online Grátis - Gera CPF Válido com Estado de Origem',
    seoDescription: 'O melhor gerador de CPF online do Brasil. Gere CPF válido matematicamente, escolha o estado de origem (São Paulo, Rio de Janeiro, Minas Gerais, etc.), valide CPF e CNPJ instantaneamente. Ferramenta gratuita para desenvolvedores e testes de software.',
  },

  // Generator Section
  generator: {
    title: 'Gerador',
    cpf: {
      label: 'Gerar CPF',
      description: 'Gere CPFs válidos matematicamente para testes',
      stateLabel: 'Estado de Origem (Opcional)',
      statePlaceholder: 'Indiferente',
      stateOptions: {
        SP: 'São Paulo (SP)',
        RJ: 'Rio de Janeiro (RJ)',
        MG: 'Minas Gerais (MG)',
        RS: 'Rio Grande do Sul (RS)',
        PR: 'Paraná (PR)',
        BA: 'Bahia (BA)',
        CE: 'Ceará (CE)',
        PE: 'Pernambuco (PE)',
        SC: 'Santa Catarina (SC)',
        DF: 'Distrito Federal (DF)',
      },
    },
    cnpj: {
      label: 'Gerar CNPJ',
      description: 'Gere CNPJs válidos matematicamente para testes',
      typeLabel: 'Tipo de CNPJ',
      matriz: 'Matriz (0001)',
      filial: 'Filial (Aleatório)',
    },
    format: {
      label: 'Com pontuação',
      toggle: 'Formatar',
    },
    generateBtn: 'Gerar CPF',
    generateBtnCnpj: 'Gerar CNPJ',
    resultLabel: 'Resultado',
    copyBtn: 'Copiar',
    copied: 'Copiado!',
    copyError: 'Erro ao copiar',
  },

  // Bulk Generator
  bulk: {
    title: 'Gerador em Massa',
    subtitle: 'Gere múltiplos CPFs ou CNPJs para testes',
    cpf: {
      label: 'Gerar CPFs',
      stateLabel: 'Estado de Origem (Opcional)',
      statePlaceholder: 'Indiferente',
      stateOptions: {
        SP: 'São Paulo (SP)',
        RJ: 'Rio de Janeiro (RJ)',
        MG: 'Minas Gerais (MG)',
        RS: 'Rio Grande do Sul (RS)',
        PR: 'Paraná (PR)',
        BA: 'Bahia (BA)',
        CE: 'Ceará (CE)',
        PE: 'Pernambuco (PE)',
        SC: 'Santa Catarina (SC)',
        DF: 'Distrito Federal (DF)',
      },
    },
    cnpj: {
      label: 'Gerar CNPJs',
      typeLabel: 'Tipo de CNPJ',
      matriz: 'Matriz (0001)',
      filial: 'Filial (Aleatório)',
    },
    quantityLabel: 'Quantidade',
    formatLabel: 'Com pontuação',
    generateBtn: 'Gerar',
    generating: 'Gerando...',
    resultsLabel: 'números gerados',
    copyBtn: 'Copiar',
    copied: 'Copiado!',
    copiedCount: 'Copiados',
    numbers: 'números',
    exportBtn: 'Exportar',
    downloadStarted: 'Download iniciado!',
    copyError: 'Erro ao copiar',
    clickToCopy: 'Clique para copiar',
    csvHeaders: {
      cpf: 'CPF,Estado',
      cnpj: 'CNPJ,Tipo',
    },
    csvStateIndifferent: 'Indiferente',
    csvTypeFilial: 'Filial',
    csvTypeMatriz: 'Matriz',
  },

  // Validator Section
  validator: {
    title: 'Validador',
    cpf: {
      label: 'Validar CPF',
      placeholder: '000.000.000-00',
      validateInRealTime: 'Valide CPFs em tempo real',
      validTitle: 'CPF Válido',
      invalidTitle: 'CPF Inválido',
    },
    cnpj: {
      label: 'Validar CNPJ',
      placeholder: '00.000.000/0001-00',
      validateInRealTime: 'Valide CNPJs em tempo real',
      validTitle: 'CNPJ Válido',
      invalidTitle: 'CNPJ Inválido',
    },
    inputLabel: 'Digite o número',
    validateBtn: 'Validar',
    clearBtn: 'Limpar',
    copyBtn: 'Copiar',
    valid: 'Válido',
    invalid: 'Inválido',
    mathematicallyValid: 'Este número é matematicamente válido.',
    notValid: 'O número não passou na validação matemática.',
    wrongLength: 'O número não tem o tamanho correto.',
    cpfValid: 'CPF Válido',
    cpfInvalid: 'CPF Inválido',
    cnpjValid: 'CNPJ Válido',
    cnpjInvalid: 'CNPJ Inválido',
    stateLabel: 'Estado: ',
    typeLabel: 'Tipo: ',
    matriz: 'Matriz',
    filial: 'Filial',
    copied: 'Copiado!',
    copyError: 'Erro ao copiar',
  },

  // Disclaimer
  disclaimer: {
    title: 'Aviso Legal',
    text1: 'Este gerador de CPF/CNPJ tem como único objetivo auxiliar desenvolvedores e estudantes em testes de software. Os números gerados são fictícios e matematicamente válidos (os dígitos verificadores estão corretos), mas não correspondem a pessoas ou empresas reais.',
    text2: 'Responsabilidade: O uso indevido destas ferramentas para fraudes, crimes ou qualquer finalidade ilícita é de total responsabilidade do usuário. A criação de documentos falsos é crime previsto no Código Penal Brasileiro.',
    text3: 'Uso Educacional: Os algoritmos são fornecidos apenas para fins educacionais e de demonstração de lógica de validação de documentos brasileiros.',
    responsibilityLabel: 'Responsabilidade',
    responsibility: 'O uso indevido destas ferramentas para fraudes, crimes ou qualquer finalidade ilícita é de total responsabilidade do usuário. A criação de documentos falsos é crime previsto no Código Penal Brasileiro.',
    educationalLabel: 'Uso Educacional',
    educational: 'Os algoritmos são fornecidos apenas para fins educacionais e de demonstração de lógica de validação de documentos brasileiros.',
  },

  // History
  history: {
    title: 'Histórico Recente',
    clear: 'Limpar',
    justNow: 'Agora',
    minutesAgo: 'Há',
    min: 'min',
    hoursAgo: 'Há',
    daysAgo: 'Há',
    cpf: 'CPF',
    cnpj: 'CNPJ',
    copy: 'Copiar',
    copied: 'Copiado!',
  },

  // About Page
  about: {
    title: 'Sobre - Como funciona o CPF/CNPJ',
    description: 'Entenda como funcionam os algoritmos de validação de CPF e CNPJ no Brasil',
    heroTitle: 'Algoritmos de CPF e CNPJ',
    heroSubtitle: 'Entenda como funcionam os cálculos matemáticos por trás dos documentos brasileiros',
    toc: {
      title: 'Conteúdo',
      cpfAlgorithm: 'Como funciona o algoritmo do CPF (Módulo 11)',
      cpfExample: 'Exemplo passo a passo',
      cpfUfCodes: 'Códigos de UF por estado',
      cnpjAlgorithm: 'Como funciona o algoritmo do CNPJ',
      matrizFilial: 'Diferença entre Matriz e Filial',
    },
    cpfAlgorithm: {
      title: 'Como funciona o algoritmo do CPF (Cálculo do Módulo 11)',
      intro: 'O CPF (Cadastro de Pessoa Física) possui 11 dígitos, sendo os dois últimos dígitos verificadores. Estes dígitos são calculados usando um algoritmo matemático baseado no <strong>módulo 11</strong>.',
      step1Title: 'Primeiro Dígito Verificador:',
      step1Item1: 'Multiplica-se os 9 primeiros dígitos pelos pesos de 10 a 2 (da esquerda para direita)',
      step1Item2: 'Soma-se os resultados das multiplicações',
      step1Item3: 'Divide-se a soma por 11 e obtém-se o resto',
      step1Item4: 'Se o resto for 0 ou 1, o dígito verificador é 0. Caso contrário, subtrai-se o resto de 11',
      step2Title: 'Segundo Dígito Verificador:',
      step2Item1: 'Multiplica-se os 10 primeiros dígitos (incluindo o primeiro dígito verificador) pelos pesos de 11 a 2',
      step2Item2: 'Soma-se os resultados e divide-se por 11',
      step2Item3: 'Aplica-se a mesma regra: resto 0 ou 1 = dígito 0; caso contrário, 11 - resto',
      codeExamples: 'Exemplo de Código',
      jsTitle: 'JavaScript',
      pythonTitle: 'Python',
      phpTitle: 'PHP',
    },
    cpfUfCodes: {
      title: 'Códigos de UF por Estado',
      subtitle: 'O 9º dígito do CPF indica o estado de emissão do documento. Use esta tabela para identificar a origem ou gerar CPFs específicos por região.',
      tableHeaders: ['Estado', 'Sigla', '9º Dígito'],
      states: [
        { state: 'Rio Grande do Sul', abbr: 'RS', digit: '0' },
        { state: 'Distrito Federal', abbr: 'DF', digit: '1' },
        { state: 'São Paulo', abbr: 'SP', digit: '2' },
        { state: 'Minas Gerais', abbr: 'MG', digit: '3' },
        { state: 'Rio de Janeiro', abbr: 'RJ', digit: '4' },
        { state: 'Espírito Santo', abbr: 'ES', digit: '5' },
        { state: 'Paraná', abbr: 'PR', digit: '6' },
        { state: 'Santa Catarina', abbr: 'SC', digit: '7' },
        { state: 'Goiás', abbr: 'GO', digit: '8' },
        { state: 'Mato Grosso', abbr: 'MT', digit: '9' },
      ],
    },
    cnpjAlgorithm: {
      title: 'Como funciona o algoritmo do CNPJ',
      intro: 'O CNPJ (Cadastro Nacional da Pessoa Jurídica) possui 14 dígitos, sendo os dois últimos dígitos verificadores. O cálculo também usa o módulo 11, mas com pesos diferentes do CPF.',
      step1Title: 'Primeiro Dígito Verificador:',
      step1Item1: 'Multiplica-se os 12 primeiros dígitos pelos pesos: 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2',
      step1Item2: 'Soma-se os resultados das multiplicações',
      step1Item3: 'Divide-se a soma por 11 e obtém-se o resto',
      step1Item4: 'Se o resto for 0 ou 1, o dígito verificador é 0. Caso contrário, subtrai-se o resto de 11',
      step2Title: 'Segundo Dígito Verificador:',
      step2Item1: 'Multiplica-se os 13 primeiros dígitos pelos pesos: 6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2',
      step2Item2: 'Aplica-se a mesma regra de cálculo',
      codeExamples: 'Exemplo de Código',
      jsTitle: 'JavaScript',
    },
    matrizFilial: {
      title: 'Diferença entre Matriz e Filial no CNPJ',
      intro: 'No sistema de cadastro de CNPJ, cada empresa pode ter uma <strong>Matriz</strong> e várias <strong>Filiais</strong>.',
      matrizTitle: 'O que é Matriz?',
      matrizDesc: 'A <strong>Matriz</strong> é a sede principal da empresa, onde está localizada a administração central. É a unidade principal que exerce o controle sobre as demais.',
      filialTitle: 'O que é Filial?',
      filialDesc: 'A <strong>Filial</strong> é uma unidade derivada da empresa, localizada em outro endereço. Pode ser uma agência, filial, representação, ou qualquer outro estabelecimento da mesma empresa.',
      diffTitle: 'Diferença Técnica',
      tableHeaders: ['Característica', 'Matriz', 'Filial'],
      rows: [
        { feature: 'Últimos 4 dígitos', matriz: '0001', filial: '0002 a 9999' },
        { feature: 'Função', matriz: 'Sede principal', filial: 'Unidade derivada' },
      ],
      exampleTitle: 'Exemplo',
      exampleDesc: 'Se uma empresa tem o CNPJ base <code>12.345.678/0001-90</code> (Matriz), suas filiais podem ser:',
      exampleItems: [
        '<code>12.345.678/0002-50</code> - Filial 1',
        '<code>12.345.678/0003-35</code> - Filial 2',
        '<code>12.345.678/0004-18</code> - Filial 3',
      ],
      exampleNote: 'Todas compartilham os mesmos 8 primeiros dígitos (identificador da empresa) e os 4 dígitos finais indicam se é matriz ou filial.',
    },
    faq: {
      title: 'Perguntas Frequentes',
      q1: 'É crime usar um gerador de CPF?',
      a1: 'Não, não é crime gerar CPFs válidos matematicamente para fins de teste em software. O uso indevido para fraudes ou crimes é o que é ilegal, não a ferramenta em si. A legislação brasileira criminaliza a falsificação de documentos, não a geração de números que seguem o algoritmo público de validação.',
      q2: 'Como saber o estado de origem de um CPF?',
      a2: 'O 9º dígito do CPF indica o estado onde o documento foi emitido. Você pode usar nossa tabela acima para identificar: 0=RS, 1=DF, 2=SP, 3=MG, 4=RJ, 5=ES, 6=PR, 7=SC, 8=GO, 9=MT.',
      q3: 'O CPF gerado é de uma pessoa real?',
      a3: 'Não. Os CPFs gerados são <strong>fictícios</strong>. Embora matematicamente válidos (os dígitos verificadores estão corretos), eles não correspondem a nenhuma pessoa cadastrada na Receita Federal. São apenas números que passam no algoritmo de validação.',
      q4: 'Os dados ficam armazenados em algum lugar?',
      a4: 'Não. Todo o processamento ocorre no seu navegador (client-side). Os números gerados não são enviados a nenhum servidor e o histórico fica apenas no seu navegador através do localStorage. Se você limpar o cache do navegador, o histórico será apagado.',
      q5: 'Posso usar em produção?',
      a5: 'Para testes e desenvolvimento, sim. Mas lembre-se que esses números são fictícios e não devem ser usados em sistemas reais que envolvam dados pessoais ou transações financeiras. Sempre use números reais com permissão adequada em ambientes de produção.',
    },
  },

  // Footer
  footer: {
    brand: 'Ferramenta gratuita para geração e validação de CPF e CNPJ para desenvolvedores e estudantes.',
    tools: 'Ferramentas',
    resources: 'Recursos',
    legal: 'Legal',
    generateCpf: 'Gerar CPF',
    generateCnpj: 'Gerar CNPJ',
    validateCpf: 'Validar CPF',
    validateCnpj: 'Validar CNPJ',
    algorithm: 'Como funciona o algoritmo',
    matrizFilial: 'Matriz vs Filial',
    faq: 'Perguntas Frequentes',
    aboutUs: 'Sobre Nós',
    terms: 'Termos de Uso',
    privacy: 'Privacidade',
    contact: 'Contato',
    copyright: '© {year} GeradorCPF.com. Todos os direitos reservados.',
    educational: 'Ferramenta para fins educacionais e de desenvolvimento de software.',
  },

  // Ad placeholders
  ad: {
    label: 'Publicidade',
    placeholder: 'Espaço para Anúncio',
  },

  advertising: {
    label: 'Publicidade',
    adSpace: 'Espaço para Anúncio',
  },

  // Toast messages
  toast: {
    success: 'Sucesso',
    error: 'Erro',
  },

  // Keyboard shortcuts hint
  keyboard: {
    hint: 'Atalhos: Enter/Space = Gerar, Ctrl+C = Copiar',
  },

  // Theme
  theme: {
    toggle: 'Alternar tema',
  },

  // Error Pages
  error: {
    notFound: {
      title: 'Página não encontrada',
      description: 'A página que você está procurando não existe ou foi movida.',
      button: 'Voltar para o Início',
    },
    serverError: {
      title: 'Erro no servidor',
      description: 'Algo deu errado. Por favor, tente novamente mais tarde.',
      button: 'Voltar para o Início',
    },
  },

  // Privacy Policy Page
  privacy: {
    title: 'Política de Privacidade - GeradorCPF.com',
    description: 'Política de privacidade do GeradorCPF.com. Saiba como protegemos seus dados, uso de localStorage, cookies, LGPD e seus direitos. Ferramenta 100% client-side sem coleta de dados pessoais.',
    heroTitle: 'Política de Privacidade',
    heroSubtitle: 'Seu privacidade é nossa prioridade. Entenda como seus dados são tratados.',
    lastUpdated: 'Última atualização: Dezembro 2024',
    sections: {
      overview: {
        title: 'Visão Geral',
        content: 'O <strong>GeradorCPF.com</strong> é uma ferramenta gratuita, de código aberto, executada 100% no navegador do usuário (client-side). Não coletamos, armazenamos ou transmitimos nenhum dado pessoal a servidores externos. Todos os processamentos de geração e validação de CPF/CNPJ ocorrem localmente no seu dispositivo.',
      },
      dataCollection: {
        title: 'Dados Coletados',
        intro: 'Não coletamos informações pessoais identificáveis. Os únicos dados armazenados localmente são:',
        items: [
          'Histórico de CPFs/CNPJs gerados ou validados (armazenado no localStorage do navegador)',
          'Preferência de tema (claro/escuro)',
          'Preferência de idioma (PT/EN)',
        ],
        note: 'Estes dados nunca saem do seu navegador e podem ser limpos a qualquer momento nas configurações do navegador.',
      },
      localStorage: {
        title: 'Uso do localStorage',
        content: 'Utilizamos o <code>localStorage</code> do navegador exclusivamente para:',
        items: [
          'Manter seu histórico de geração/validação entre sessões',
          'Salvar sua preferência de tema (dark/light mode)',
          'Salvar sua preferência de idioma',
        ],
        note: 'Você pode limpar o histórico a qualquer momento usando o botão "Limpar" na seção de histórico, ou limpar todo o localStorage nas configurações do seu navegador.',
      },
      cookies: {
        title: 'Cookies e Tecnologias Similares',
        content: '<strong>Não utilizamos cookies</strong> de rastreamento, análise, publicidade ou sessão. A única exceção pode ser cookies essenciais definidos por provedores de infraestrutura (como CDN ou hospedagem) para funcionamento básico do site, sobre os quais não temos controle direto.',
      },
      thirdParty: {
        title: 'Serviços de Terceiros',
        intro: 'Nosso site pode carregar recursos de terceiros:',
        items: [
          '<strong>Google Fonts</strong> (fonts.googleapis.com) - para fontes Inter e Roboto. O Google pode coletar dados de uso conforme sua política de privacidade.',
          '<strong>Provedores de CDN/Hospedagem</strong> - para entrega de arquivos estáticos.',
        ],
        note: 'Não integramos Google Analytics, Facebook Pixel, ou qualquer ferramenta de rastreamento comportamental.',
      },
      adsense: {
        title: 'Publicidade (Google AdSense)',
        content: 'Este site pode exibir anúncios através do <strong>Google AdSense</strong>. O Google pode usar cookies para personalizar anúncios com base em visitas anteriores a este ou outros sites. Você pode desativar anúncios personalizados acessando <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer" class="text-[#1a56a8] hover:underline">Configurações de Anúncios do Google</a>. Para mais informações, consulte a <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer" class="text-[#1a56a8] hover:underline">Política de Privacidade do Google</a>.',
      },
      lgpd: {
        title: 'Conformidade com a LGPD (Lei 13.709/2018)',
        intro: 'Como não coletamos dados pessoais, nossa conformidade se baseia nos princípios:',
        items: [
          '<strong>Finalidade:</strong> Dados locais servem apenas para funcionalidade da ferramenta (histórico, preferências)',
          '<strong>Minimização:</strong> Apenas dados estritamente necessários são armazenados localmente',
          '<strong>Acesso e Controle:</strong> Você tem controle total - pode visualizar, exportar ou apagar seus dados a qualquer momento',
          '<strong>Segurança:</strong> Dados ficam no seu dispositivo, não em nossos servidores',
          '<strong>Transparência:</strong> Esta política explica exatamente o que acontece com seus dados',
        ],
      },
      rights: {
        title: 'Seus Direitos',
        content: 'Como titular de dados, você tem o direito de:',
        items: [
          '<strong>Acesso:</strong> Ver quais dados estão no localStorage (ferramentas do desenvolvedor do navegador)',
          '<strong>Retificação:</strong> Corrigir preferências alterando nas configurações da ferramenta',
          '<strong>Exclusão:</strong> Limpar histórico ou todo o localStorage a qualquer momento',
          '<strong>Portabilidade:</strong> Copiar o histórico manualmente (não há exportação automatizada)',
          '<strong>Oposição:</strong> Não usar a ferramenta se discordar do armazenamento local',
        ],
      },
      children: {
        title: 'Privacidade de Crianças',
        content: 'Esta ferramenta não é direcionada a menores de 13 anos. Não coletamos intencionalmente dados de crianças. Se você é pai/mãe e acredita que seu filho nos forneceu dados, entre em contato para remoção.',
      },
      security: {
        title: 'Segurança',
        content: 'Como processamos tudo localmente (client-side), não há risco de vazamento de dados em trânsito ou em servidores. O site usa <strong>HTTPS</strong> para proteger a integridade do código entregue ao seu navegador. Recomendamos manter seu navegador atualizado.',
      },
      changes: {
        title: 'Alterações nesta Política',
        content: 'Podemos atualizar esta política ocasionalmente. A data da "Última atualização" no topo reflete a versão mais recente. Recomendamos revisar periodicamente. Mudanças significativas serão destacadas na página inicial.',
      },
      contact: {
        title: 'Contato',
        content: 'Dúvidas sobre esta política ou privacidade? Entre em contato através da nossa <a href="/pt/contato" class="text-[#1a56a8] hover:underline">página de contato</a>.',
      },
    },
  },

  // Terms of Use Page
  terms: {
    title: 'Termos de Uso - GeradorCPF.com',
    description: 'Termos de uso e condições de uso do GeradorCPF.com. Regras para uso do gerador de CPF/CNPJ, responsabilidades, limitações e aspectos legais. Leia antes de usar.',
    heroTitle: 'Termos de Uso',
    heroSubtitle: 'Regras e condições para uso da nossa ferramenta de geração e validação de CPF/CNPJ.',
    lastUpdated: 'Última atualização: Dezembro 2024',
    sections: {
      acceptance: {
        title: '1. Aceitação dos Termos',
        content: 'Ao acessar e usar o <strong>GeradorCPF.com</strong>, você concorda em cumprir estes Termos de Uso e todas as leis aplicáveis. Se não concordar com qualquer parte, não use a ferramenta.',
      },
      purpose: {
        title: '2. Finalidade da Ferramenta',
        content: 'Esta ferramenta destina-se exclusivamente a:',
        items: [
          '<strong>Desenvolvimento de Software:</strong> Testes de formulários, validações, APIs e sistemas',
          '<strong>Educação:</strong> Aprendizado sobre algoritmos de validação de documentos brasileiros',
          '<strong>QA e Testes:</strong> Geração de massa de dados para testes automatizados',
          '<strong>Demonstrações:</strong> Protótipos, mockups e apresentações técnicas',
        ],
        note: 'NÃO se destina a uso em produção, cadastros reais, transações financeiras ou qualquer fim oficial.',
      },
      license: {
        title: '3. Licença de Uso',
        content: 'Concedemos a você uma licença <strong>não exclusiva, intransferível e revogável</strong> para usar a ferramenta para os fins permitidos acima. O código-fonte dos algoritmos (Módulo 11) é de domínio público e pode ser usado livremente. A interface, design e conteúdo do site são propriedade do GeradorCPF.com.',
      },
      restrictions: {
        title: '4. Restrições e Proibições',
        content: 'É <strong>estritamente proibido</strong> usar esta ferramenta para:',
        items: [
          'Fraudes, estelionato, falsidade ideológica ou qualquer crime (Arts. 171, 297, 299, 304 do Código Penal)',
          'Cadastros em sistemas reais, sites de e-commerce, bancos, órgãos públicos',
          'Obter crédito, benefícios sociais, abrir contas ou assinar contratos',
          'Criar documentos falsos ou tentar passar números gerados como reais',
          'Engenharia reversa, descompilação ou tentativa de extrair código do servidor (exceto código client-side visível)',
          'Uso automatizado excessivo que degrade o serviço (scraping, bots)',
          'Redistribuição da ferramenta como se fosse sua (exceto código dos algoritmos)',
        ],
      },
      disclaimer: {
        title: '5. Isenção de Responsabilidade',
        content: 'A ferramenta é fornecida <strong>"como está" (AS IS)</strong>, sem garantias de qualquer tipo:',
        items: [
          '<strong>Sem garantia de disponibilidade:</strong> O site pode ficar indisponível sem aviso prévio',
          '<strong>Sem garantia de precisão:</strong> Embora os algoritmos sejam corretos, não garantimos ausência de bugs',
          '<strong>Sem garantia de adequação:</strong> Não garantimos que atenda a requisitos específicos seus',
          '<strong>Números são fictícios:</strong> CPFs/CNPJs gerados NÃO existem na Receita Federal',
        ],
        note: 'Não nos responsabilizamos por danos diretos, indiretos, incidentais, consequenciais ou punitivos decorrentes do uso ou incapacidade de usar a ferramenta.',
      },
      liability: {
        title: '6. Limitação de Responsabilidade',
        content: 'Em nenhuma hipótese o GeradorCPF.com, seus mantenedores ou colaboradores serão responsáveis por:',
        items: [
          'Danos por uso indevido da ferramenta para fins ilícitos',
          'Perda de dados, lucros cessantes ou interrupção de negócios',
          'Problemas decorrentes de CPFs/CNPJs gerados coincidirem com reais (probabilidade estatística mínima)',
          'Ações de terceiros baseadas no uso da ferramenta',
        ],
        note: 'Sua responsabilidade pelo uso é exclusiva e intransferível.',
      },
      intellectualProperty: {
        title: '7. Propriedade Intelectual',
        content: 'Todo o conteúdo do site (textos, design, interface, código da aplicação) é propriedade do GeradorCPF.com ou licenciado. Os <strong>algoritmos de validação (Módulo 11) são de domínio público</strong> e não são propriedade nossa. Você pode usar os algoritmos livremente em seus projetos.',
      },
      links: {
        title: '8. Links para Terceiros',
        content: 'Nosso site pode conter links para sites externos (Google Fonts, AdSense, documentação oficial). Não controlamos e não nos responsabilizamos pelo conteúdo, políticas ou práticas desses sites.',
      },
      termination: {
        title: '9. Rescisão',
        content: 'Podemos suspender ou encerrar seu acesso à ferramenta a qualquer momento, sem aviso prévio, por violação destes termos ou por qualquer outro motivo. As disposições de isenção de responsabilidade e limitação de responsabilidade sobrevivem à rescisão.',
      },
      governingLaw: {
        title: '10. Lei Aplicável e Foro',
        content: 'Estes termos são regidos pelas leis da <strong>República Federativa do Brasil</strong>. Qualquer controvérsia será resolvida no foro da Comarca de São Paulo/SP, com renúncia a qualquer outro.',
      },
      contact: {
        title: '11. Contato',
        content: 'Dúvidas sobre estes termos? Entre em contato pela nossa <a href="/pt/contato" class="text-[#1a56a8] hover:underline">página de contato</a>.',
      },
    },
  },

  // Contact Page
  contact: {
    title: 'Contato - GeradorCPF.com',
    description: 'Entre em contato com a equipe do GeradorCPF.com. Dúvidas, sugestões, relatos de bugs, parcerias ou questões legais. Responderemos o mais breve possível.',
    heroTitle: 'Entre em Contato',
    heroSubtitle: 'Tem dúvidas, sugestões ou precisa de ajuda? Estamos aqui para ajudar.',
    formTitle: 'Formulário de Contato',
    form: {
      title: 'Formulário de Contato',
      nameLabel: 'Nome',
      namePlaceholder: 'Seu nome',
      emailLabel: 'E-mail',
      emailPlaceholder: 'seu@email.com',
      subjectLabel: 'Assunto',
      subjectPlaceholder: 'Selecione um assunto',
      subjectOptions: {
        general: 'Dúvida Geral',
        bug: 'Relatar Bug/Erro',
        suggestion: 'Sugestão de Melhoria',
        partnership: 'Parceria/Publicidade',
        legal: 'Questão Legal/LGPD',
        other: 'Outro',
      },
      subjectGeneral: 'Dúvida Geral',
      subjectSupport: 'Suporte Técnico',
      subjectBug: 'Relatar Bug/Erro',
      subjectFeature: 'Sugestão de Melhoria',
      subjectPrivacy: 'Questão Legal/LGPD',
      subjectBusiness: 'Parceria/Publicidade',
      subjectOther: 'Outro',
      messageLabel: 'Mensagem',
      messagePlaceholder: 'Descreva sua dúvida, sugestão ou problema...',
      privacyConsent: 'Concordo com a <a href="/pt/privacidade" class="text-[#1a56a8] hover:underline">Política de Privacidade</a> e autorizo o processamento dos meus dados para fins de contato.',
      submitBtn: 'Enviar Mensagem',
      submitting: 'Enviando...',
      success: 'Mensagem enviada com sucesso! Responderemos em breve.',
      error: 'Erro ao enviar. Tente novamente ou envie e-mail diretamente.',
      required: 'Campo obrigatório',
      invalidEmail: 'E-mail inválido',
      note: 'O formulário abrirá seu cliente de e-mail padrão. Se não funcionar, envie diretamente para contato@geradorcpf.com',
    },
    infoTitle: 'Outras Formas de Contato',
    info: {
      title: 'Outras Formas de Contato',
      email: {
        label: 'E-mail Direto',
        value: 'contato@geradorcpf.com',
        description: 'Para questões formais, LGPD, parcerias ou remoção de dados',
      },
      github: {
        label: 'GitHub Issues',
        value: 'github.com/geradorcpf/geradorcpf.com/issues',
        description: 'Para relatar bugs técnicos ou sugerir melhorias no código',
      },
      responseTime: {
        label: 'Tempo de Resposta',
        value: 'Até 48 horas úteis',
        description: 'Respondemos o mais rápido possível',
      },
    },
    responseTitle: 'Tempo de Resposta',
    responseContent: 'Nosso compromisso é responder todas as mensagens em até <strong>48 horas úteis</strong>. Para questões urgentes ou legais (LGPD), priorizamos o atendimento. Se não receber resposta, verifique sua pasta de spam ou entre em contato diretamente pelo e-mail.',
    faqTitle: 'Perguntas Frequentes',
    faq: {
      title: 'Perguntas Rápidas',
      items: [
        {
          q: 'O CPF gerado é de uma pessoa real?',
          a: 'Não. São números fictícios, matematicamente válidos, mas não cadastrados na Receita Federal.',
        },
        {
          q: 'Posso usar em produção?',
          a: 'Não recomendado. Use apenas para testes e desenvolvimento. Em produção, use dados reais com consentimento.',
        },
        {
          q: 'Meus dados são coletados?',
          a: 'Não. Tudo roda no seu navegador (client-side). Só salvamos preferências e histórico no localStorage local.',
        },
        {
          q: 'Como reportar um bug?',
          a: 'Use o formulário acima selecionando "Relatar Bug" ou abra uma issue no GitHub.',
        },
      ],
    },
    faqItems: [
      {
        question: 'O CPF gerado é de uma pessoa real?',
        answer: 'Não. São números fictícios, matematicamente válidos, mas não cadastrados na Receita Federal.',
      },
      {
        question: 'Posso usar em produção?',
        answer: 'Não recomendado. Use apenas para testes e desenvolvimento. Em produção, use dados reais com consentimento.',
      },
      {
        question: 'Meus dados são coletados?',
        answer: 'Não. Tudo roda no seu navegador (client-side). Só salvamos preferências e histórico no localStorage local.',
      },
      {
        question: 'Como reportar um bug?',
        answer: 'Use o formulário acima selecionando "Relatar Bug" ou abra uma issue no GitHub.',
      },
    ],
    quickLinksTitle: 'Links Úteis',
    quickLinks: {
      privacy: 'Política de Privacidade',
      privacyDesc: 'Como protegemos seus dados',
      terms: 'Termos de Uso',
      termsDesc: 'Regras e condições de uso',
      about: 'Sobre Nós',
      aboutDesc: 'Nossa missão e valores',
      home: 'Página Inicial',
      homeDesc: 'Voltar ao gerador',
    },
  },

  // About Us Page (structure for /pt/sobre)
  aboutUs: {
    title: 'Sobre Nós - GeradorCPF.com',
    description: 'Conheça o GeradorCPF.com: nossa missão, valores, equipe e por que criamos a melhor ferramenta gratuita de geração e validação de CPF/CNPJ para desenvolvedores brasileiros.',
    heroTitle: 'Sobre o GeradorCPF.com',
    heroSubtitle: 'Ferramenta gratuita, open-source e 100% client-side para desenvolvedores brasileiros.',
    missionTitle: 'Nossa Missão',
    missionContent: 'Democratizar o acesso a ferramentas de qualidade para geração e validação de CPF/CNPJ, eliminando a necessidade de bibliotecas complexas, backends ou cadastros. Acreditamos que desenvolvedores brasileiros merecem ferramentas nativas, gratuitas e que respeitem sua privacidade.',
    valuesTitle: 'Nossos Valores',
    values: [
      {
        title: 'Privacidade em Primeiro Lugar',
        description: 'Zero coleta de dados. Zero rastreamento. Tudo roda no seu navegador. Seus dados nunca saem do seu dispositivo.',
        icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />',
      },
      {
        title: 'Qualidade Técnica',
        description: 'Algoritmos corretos (Módulo 11 oficial), código limpo, TypeScript, testes, PWA, acessibilidade.',
        icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />',
      },
      {
        title: 'Gratuidade Real',
        description: 'Sem paywall, sem limite de uso, sem cadastro, sem "plano premium". Gratuito para sempre.',
        icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />',
      },
      {
        title: 'Foco no Desenvolvedor BR',
        description: 'Feito por brasileiros, para brasileiros. Suporte a UF, Matriz/Filial, português nativo.',
        icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />',
      },
      {
        title: 'Transparência',
        description: 'Código aberto, algoritmos documentados, sem caixas pretas. Você sabe exatamente o que roda.',
        icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />',
      },
      {
        title: 'Simplicidade',
        description: 'Interface limpa, rápida, sem distrações. Gera, valida, copia. Pronto.',
        icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />',
      },
    ],
    historyTitle: 'Nossa História',
    history: [
      {
        year: '2024 - Início do Projeto',
        description: 'Identificação da necessidade de uma ferramenta brasileira, gratuita e privada para geração de CPF/CNPJ.',
      },
      {
        year: '2024 - Lançamento v1.0',
        description: 'Primeira versão com gerador CPF/CNPJ, validador, histórico local e suporte a UF/Matriz-Filial.',
      },
      {
        year: '2024 - PWA e Offline',
        description: 'Adição de Service Worker para funcionamento offline e instalação como app.',
      },
      {
        year: '2024 - Internacionalização',
        description: 'Suporte completo a Português e Inglês com traduções nativas.',
      },
      {
        year: '2024 - Páginas Legais',
        description: 'Adição de Política de Privacidade, Termos de Uso, Contato e Sobre Nós com conformidade LGPD.',
      },
    ],
    techTitle: 'Tecnologias Utilizadas',
    techStack: [
      { name: 'Astro', description: 'Static Site Generator moderno', icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />' },
      { name: 'Tailwind CSS', description: 'Estilização utility-first', icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17l.007-.007z" />' },
      { name: 'TypeScript', description: 'Tipagem estática robusta', icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />' },
      { name: 'Vite', description: 'Build ultra-rápido', icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />' },
      { name: 'Service Workers', description: 'PWA para offline', icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />' },
      { name: 'localStorage', description: 'Histórico local', icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />' },
    ],
    teamTitle: 'Equipe',
    team: [
      { name: 'Desenvolvedores Brasileiros', role: 'Mantenedores', bio: 'Apaixonados por criar ferramentas úteis para a comunidade de desenvolvedores.', icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />' },
      { name: 'Comunidade Open Source', role: 'Contribuidores', bio: 'Reportam bugs, sugerem melhorias e enviam Pull Requests.', icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />' },
      { name: 'Você', role: 'Usuário', bio: 'Sua participação usando, testando e compartilhando faz o projeto crescer.', icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />' },
    ],
    contributeTitle: 'Como Contribuir',
    contributeContent: 'O GeradorCPF.com é um projeto open-source mantido pela comunidade. Sua ajuda faz a diferença!',
    contributeGithub: 'Ver no GitHub',
    contributeContact: 'Entrar em Contato',
    ctaTitle: 'Pronto para Começar?',
    ctaDescription: 'Gere e valide CPFs e CNPJs gratuitamente, sem cadastro e 100% no seu navegador.',
    ctaButton: 'Ir para o Gerador',
  },
};