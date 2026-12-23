export default {
  // Meta
  title: 'Free CPF/CNPJ Generator & Validator - Generate Valid CPF Online',
  description: 'Free, fast, and secure CPF/CNPJ generator. Generate mathematically valid CPF with state of origin (SP, RJ, MG, etc.), validate CPF/CNPJ in real-time, bulk generator with CSV export. 100% client-side tool for developers and students. Try it free!',

  // Header/Navigation
  nav: {
    home: 'Home',
    generator: 'Generator',
    validator: 'Validator',
    about: 'Algorithm',
    aboutUs: 'About Us',
  },

  // Language switcher
  language: {
    pt: 'Português',
    en: 'English',
    switch: 'Change language',
  },

  // Hero Section
  hero: {
    title: 'Free CPF/CNPJ Generator & Validator',
    subtitle: 'Free, fast, and secure tool for developers and students. Generate mathematically valid CPF with state of origin (SP, RJ, MG, RS, PR, BA, CE, PE, SC, DF), validate CPF/CNPJ in real-time, bulk generate with CSV export. 100% client-side, no registration required.',
    seoTitle: 'Free Online CPF Generator - Generate Valid CPF with State Origin',
    seoDescription: 'The best free online CPF generator for Brazil. Generate mathematically valid CPF, choose state of origin (São Paulo, Rio de Janeiro, Minas Gerais, etc.), validate CPF and CNPJ instantly. Free tool for developers and software testing.',
  },

  // Generator Section
  generator: {
    title: 'Generator',
    cpf: {
      label: 'Generate CPF',
      description: 'Generate mathematically valid CPFs for testing',
      stateLabel: 'State of Origin (Optional)',
      statePlaceholder: 'Any',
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
        DF: 'Federal District (DF)',
      },
    },
    cnpj: {
      label: 'Generate CNPJ',
      description: 'Generate mathematically valid CNPJs for testing',
      typeLabel: 'CNPJ Type',
      matriz: 'Head Office (0001)',
      filial: 'Branch (Random)',
    },
    format: {
      label: 'With formatting',
      toggle: 'Format',
    },
    generateBtn: 'Generate CPF',
    generateBtnCnpj: 'Generate CNPJ',
    resultLabel: 'Result',
    copyBtn: 'Copy',
    copied: 'Copied!',
    copyError: 'Copy error',
  },

  // Bulk Generator
  bulk: {
    title: 'Bulk Generator',
    subtitle: 'Generate multiple CPFs or CNPJs for testing',
    cpf: {
      label: 'Generate CPFs',
      stateLabel: 'State of Origin (Optional)',
      statePlaceholder: 'Any',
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
        DF: 'Federal District (DF)',
      },
    },
    cnpj: {
      label: 'Generate CNPJs',
      typeLabel: 'CNPJ Type',
      matriz: 'Head Office (0001)',
      filial: 'Branch (Random)',
    },
    quantityLabel: 'Quantity',
    formatLabel: 'With formatting',
    generateBtn: 'Generate',
    generating: 'Generating...',
    resultsLabel: 'numbers generated',
    copyBtn: 'Copy All',
    copied: 'Copied!',
    copiedCount: 'Copied',
    numbers: 'numbers',
    exportBtn: 'Export',
    downloadStarted: 'Download started!',
    copyError: 'Copy error',
    clickToCopy: 'Click to copy',
    csvHeaders: {
      cpf: 'CPF,State',
      cnpj: 'CNPJ,Type',
    },
    csvStateIndifferent: 'Any',
    csvTypeFilial: 'Branch',
    csvTypeMatriz: 'Head Office',
  },

  // Validator Section
  validator: {
    title: 'Validator',
    cpf: {
      label: 'Validate CPF',
      placeholder: '000.000.000-00',
      validateInRealTime: 'Validate CPFs in real time',
      validTitle: 'Valid CPF',
      invalidTitle: 'Invalid CPF',
    },
    cnpj: {
      label: 'Validate CNPJ',
      placeholder: '00.000.000/0001-00',
      validateInRealTime: 'Validate CNPJs in real time',
      validTitle: 'Valid CNPJ',
      invalidTitle: 'Invalid CNPJ',
    },
    inputLabel: 'Enter the number',
    validateBtn: 'Validate',
    clearBtn: 'Clear',
    copyBtn: 'Copy',
    valid: 'Valid',
    invalid: 'Invalid',
    mathematicallyValid: 'This number is mathematically valid.',
    notValid: 'The number failed mathematical validation.',
    wrongLength: 'The number does not have the correct length.',
    cpfValid: 'Valid CPF',
    cpfInvalid: 'Invalid CPF',
    cnpjValid: 'Valid CNPJ',
    cnpjInvalid: 'Invalid CNPJ',
    stateLabel: 'State: ',
    typeLabel: 'Type: ',
    matriz: 'Head Office',
    filial: 'Branch',
    copied: 'Copied!',
    copyError: 'Copy error',
  },

  // Disclaimer
  disclaimer: {
    title: 'Legal Disclaimer',
    text1: 'This CPF/CNPJ generator is intended solely to assist developers and students with software testing. The generated numbers are fictitious and mathematically valid (the check digits are correct), but do not correspond to real people or companies.',
    text2: 'Responsibility: Misuse of these tools for fraud, crimes, or any illicit purpose is entirely the user\'s responsibility. Creating false documents is a crime under the Brazilian Penal Code.',
    text3: 'Educational Use: The algorithms are provided only for educational purposes and demonstration of Brazilian document validation logic.',
    responsibilityLabel: 'Responsibility',
    responsibility: 'Misuse of these tools for fraud, crimes, or any illicit purpose is entirely the user\'s responsibility. Creating false documents is a crime under the Brazilian Penal Code.',
    educationalLabel: 'Educational Use',
    educational: 'The algorithms are provided only for educational purposes and demonstration of Brazilian document validation logic.',
  },

  // History
  history: {
    title: 'Recent History',
    clear: 'Clear',
    justNow: 'Now',
    minutesAgo: '',
    min: 'min ago',
    hoursAgo: '',
    daysAgo: '',
    cpf: 'CPF',
    cnpj: 'CNPJ',
    copy: 'Copy',
    copied: 'Copied!',
  },

  // About Page
  about: {
    title: 'About - How CPF/CNPJ Works',
    description: 'Understand how CPF and CNPJ validation algorithms work in Brazil',
    heroTitle: 'CPF and CNPJ Algorithms',
    heroSubtitle: 'Understand the mathematical calculations behind Brazilian documents',
    toc: {
      title: 'Contents',
      cpfAlgorithm: 'How the CPF Algorithm Works (Module 11)',
      cpfExample: 'Step by Step Example',
      cpfUfCodes: 'UF Codes by State',
      cnpjAlgorithm: 'How the CNPJ Algorithm Works',
      matrizFilial: 'Difference Between Head Office and Branch',
    },
    cpfAlgorithm: {
      title: 'How the CPF Algorithm Works (Module 11 Calculation)',
      intro: 'The CPF (Individual Taxpayer Registry) has 11 digits, with the last two being check digits. These digits are calculated using a mathematical algorithm based on <strong>module 11</strong>.',
      step1Title: 'First Check Digit:',
      step1Item1: 'Multiply the first 9 digits by weights 10 to 2 (left to right)',
      step1Item2: 'Sum the multiplication results',
      step1Item3: 'Divide the sum by 11 and get the remainder',
      step1Item4: 'If remainder is 0 or 1, the check digit is 0. Otherwise, subtract remainder from 11',
      step2Title: 'Second Check Digit:',
      step2Item1: 'Multiply the first 10 digits (including first check digit) by weights 11 to 2',
      step2Item2: 'Sum the results and divide by 11',
      step2Item3: 'Apply the same rule: remainder 0 or 1 = digit 0; otherwise, 11 - remainder',
      codeExamples: 'Code Examples',
      jsTitle: 'JavaScript',
      pythonTitle: 'Python',
      phpTitle: 'PHP',
    },
    cpfUfCodes: {
      title: 'UF Codes by State',
      subtitle: 'The 9th digit of the CPF indicates the state where the document was issued. Use this table to identify origin or generate CPFs for specific regions.',
      tableHeaders: ['State', 'Abbreviation', '9th Digit'],
      states: [
        { state: 'Rio Grande do Sul', abbr: 'RS', digit: '0' },
        { state: 'Federal District', abbr: 'DF', digit: '1' },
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
      title: 'How the CNPJ Algorithm Works',
      intro: 'The CNPJ (National Registry of Legal Entities) has 14 digits, with the last two being check digits. The calculation also uses module 11, but with different weights than CPF.',
      step1Title: 'First Check Digit:',
      step1Item1: 'Multiply the first 12 digits by weights: 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2',
      step1Item2: 'Sum the multiplication results',
      step1Item3: 'Divide the sum by 11 and get the remainder',
      step1Item4: 'If remainder is 0 or 1, the check digit is 0. Otherwise, subtract remainder from 11',
      step2Title: 'Second Check Digit:',
      step2Item1: 'Multiply the first 13 digits by weights: 6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2',
      step2Item2: 'Apply the same calculation rule',
      codeExamples: 'Code Examples',
      jsTitle: 'JavaScript',
    },
    matrizFilial: {
      title: 'Difference Between Head Office and Branch in CNPJ',
      intro: 'In the CNPJ registration system, each company can have a <strong>Head Office</strong> and multiple <strong>Branches</strong>.',
      matrizTitle: 'What is Head Office?',
      matrizDesc: 'The <strong>Head Office</strong> is the company\'s main headquarters, where central administration is located. It is the main unit that exercises control over the others.',
      filialTitle: 'What is a Branch?',
      filialDesc: 'A <strong>Branch</strong> is a derived unit of the company, located at another address. It can be an agency, branch, representation, or any other establishment of the same company.',
      diffTitle: 'Technical Difference',
      tableHeaders: ['Characteristic', 'Head Office', 'Branch'],
      rows: [
        { feature: 'Last 4 digits', matriz: '0001', filial: '0002 to 9999' },
        { feature: 'Function', matriz: 'Main headquarters', filial: 'Derived unit' },
      ],
      exampleTitle: 'Example',
      exampleDesc: 'If a company has the base CNPJ <code>12.345.678/0001-90</code> (Head Office), its branches can be:',
      exampleItems: [
        '<code>12.345.678/0002-50</code> - Branch 1',
        '<code>12.345.678/0003-35</code> - Branch 2',
        '<code>12.345.678/0004-18</code> - Branch 3',
      ],
      exampleNote: 'All share the same first 8 digits (company identifier) and the last 4 digits indicate whether it is a head office or branch.',
    },
    faq: {
      title: 'Frequently Asked Questions',
      q1: 'Is it a crime to use a CPF generator?',
      a1: 'No, it is not a crime to generate mathematically valid CPFs for software testing purposes. Misuse for fraud or crimes is what is illegal, not the tool itself. Brazilian law criminalizes document forgery, not the generation of numbers that follow the public validation algorithm.',
      q2: 'How to know the state of origin of a CPF?',
      a2: 'The 9th digit of the CPF indicates the state where the document was issued. You can use our table above to identify: 0=RS, 1=DF, 2=SP, 3=MG, 4=RJ, 5=ES, 6=PR, 7=SC, 8=GO, 9=MT.',
      q3: 'Is the generated CPF from a real person?',
      a3: 'No. The generated CPFs are <strong>fictitious</strong>. Although mathematically valid (the check digits are correct), they do not correspond to any person registered with the Brazilian Federal Revenue. They are just numbers that pass the validation algorithm.',
      q4: 'Is data stored anywhere?',
      a4: 'No. All processing occurs in your browser (client-side). Generated numbers are not sent to any server and history stays only in your browser via localStorage. If you clear your browser cache, history will be erased.',
      q5: 'Can I use in production?',
      a5: 'For testing and development, yes. But remember these numbers are fictitious and should not be used in real systems involving personal data or financial transactions. Always use real numbers with proper permission in production environments.',
    },
  },

  // Footer
  footer: {
    brand: 'Free tool for generating and validating CPF and CNPJ for developers and students.',
    tools: 'Tools',
    resources: 'Resources',
    legal: 'Legal',
    generateCpf: 'Generate CPF',
    generateCnpj: 'Generate CNPJ',
    validateCpf: 'Validate CPF',
    validateCnpj: 'Validate CNPJ',
    algorithm: 'How the algorithm works',
    matrizFilial: 'Head Office vs Branch',
    faq: 'FAQ',
    aboutUs: 'About Us',
    terms: 'Terms of Use',
    privacy: 'Privacy',
    contact: 'Contact',
    copyright: '© {year} GeradorCPF.com. All rights reserved.',
    educational: 'Tool for educational and software development purposes.',
  },

  // Ad placeholders
  ad: {
    label: 'Advertisement',
    placeholder: 'Ad Space',
  },

  advertising: {
    label: 'Advertisement',
    adSpace: 'Ad Space',
  },

  // Toast messages
  toast: {
    success: 'Success',
    error: 'Error',
  },

  // Keyboard shortcuts hint
  keyboard: {
    hint: 'Shortcuts: Enter/Space = Generate, Ctrl+C = Copy',
  },

  // Theme
  theme: {
    toggle: 'Toggle theme',
  },

  // Error Pages
  error: {
    notFound: {
      title: 'Page not found',
      description: 'The page you are looking for does not exist or has been moved.',
      button: 'Back to Home',
    },
    serverError: {
      title: 'Server error',
      description: 'Something went wrong. Please try again later.',
      button: 'Back to Home',
    },
  },

  // Privacy Policy Page
  privacy: {
    title: 'Privacy Policy - GeradorCPF.com',
    description: 'Privacy policy of GeradorCPF.com. Learn how we protect your data, localStorage usage, cookies, LGPD compliance and your rights. 100% client-side tool with no personal data collection.',
    heroTitle: 'Privacy Policy',
    heroSubtitle: 'Your privacy is our priority. Understand how your data is handled.',
    lastUpdated: 'Last updated: December 2024',
    sections: {
      overview: {
        title: 'Overview',
        content: '<strong>GeradorCPF.com</strong> is a free, open-source tool running 100% in the user\'s browser (client-side). We do not collect, store, or transmit any personal data to external servers. All CPF/CNPJ generation and validation processing occurs locally on your device.',
      },
      dataCollection: {
        title: 'Data Collected',
        intro: 'We do not collect personally identifiable information. The only data stored locally are:',
        items: [
          'History of generated/validated CPFs/CNPJs (stored in browser localStorage)',
          'Theme preference (light/dark mode)',
          'Language preference (PT/EN)',
        ],
        note: 'This data never leaves your browser and can be cleared at any time in your browser settings.',
      },
      localStorage: {
        title: 'localStorage Usage',
        content: 'We use browser <code>localStorage</code> exclusively for:',
        items: [
          'Maintain your generation/validation history between sessions',
          'Save your theme preference (dark/light mode)',
          'Save your language preference',
        ],
        note: 'You can clear history anytime using the "Clear" button in the history section, or clear all localStorage in your browser settings.',
      },
      cookies: {
        title: 'Cookies and Similar Technologies',
        content: '<strong>We do not use</strong> tracking, analytics, advertising, or session cookies. The only exception may be essential cookies set by infrastructure providers (CDN or hosting) for basic site functionality, over which we have no direct control.',
      },
      thirdParty: {
        title: 'Third-Party Services',
        intro: 'Our site may load resources from third parties:',
        items: [
          '<strong>Google Fonts</strong> (fonts.googleapis.com) - for Inter and Roboto fonts. Google may collect usage data per their privacy policy.',
          '<strong>CDN/Hosting Providers</strong> - for static file delivery.',
        ],
        note: 'We do not integrate Google Analytics, Facebook Pixel, or any behavioral tracking tools.',
      },
      adsense: {
        title: 'Advertising (Google AdSense)',
        content: 'This site may display ads through <strong>Google AdSense</strong>. Google may use cookies to personalize ads based on previous visits to this or other sites. You can opt out of personalized ads at <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer" class="text-[#1a56a8] hover:underline">Google Ad Settings</a>. For more information, see <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer" class="text-[#1a56a8] hover:underline">Google\'s Privacy Policy</a>.',
      },
      lgpd: {
        title: 'LGPD Compliance (Law 13.709/2018)',
        intro: 'As we do not collect personal data, our compliance is based on principles:',
        items: [
          '<strong>Purpose:</strong> Local data serves only tool functionality (history, preferences)',
          '<strong>Minimization:</strong> Only strictly necessary data is stored locally',
          '<strong>Access and Control:</strong> You have full control - view, export, or delete your data anytime',
          '<strong>Security:</strong> Data stays on your device, not on our servers',
          '<strong>Transparency:</strong> This policy explains exactly what happens with your data',
        ],
      },
      rights: {
        title: 'Your Rights',
        content: 'As a data subject, you have the right to:',
        items: [
          '<strong>Access:</strong> View what data is in localStorage (browser dev tools)',
          '<strong>Rectification:</strong> Correct preferences by changing in tool settings',
          '<strong>Erasure:</strong> Clear history or all localStorage anytime',
          '<strong>Portability:</strong> Manually copy history (no automated export)',
          '<strong>Objection:</strong> Not use the tool if you disagree with local storage',
        ],
      },
      children: {
        title: 'Children\'s Privacy',
        content: 'This tool is not directed at children under 13. We do not knowingly collect data from children. If you are a parent and believe your child provided us data, contact us for removal.',
      },
      security: {
        title: 'Security',
        content: 'Since we process everything locally (client-side), there is no risk of data leakage in transit or on servers. The site uses <strong>HTTPS</strong> to protect code integrity delivered to your browser. We recommend keeping your browser updated.',
      },
      changes: {
        title: 'Changes to This Policy',
        content: 'We may update this policy occasionally. The "Last updated" date at the top reflects the latest version. We recommend reviewing periodically. Significant changes will be highlighted on the home page.',
      },
      contact: {
        title: 'Contact',
        content: 'Questions about this policy or privacy? Contact us through our <a href="/en/contact" class="text-[#1a56a8] hover:underline">contact page</a>.',
      },
    },
  },

  // Terms of Use Page
  terms: {
    title: 'Terms of Use - GeradorCPF.com',
    description: 'Terms of use and conditions for GeradorCPF.com. Rules for using the CPF/CNPJ generator, responsibilities, limitations and legal aspects. Read before using.',
    heroTitle: 'Terms of Use',
    heroSubtitle: 'Rules and conditions for using our CPF/CNPJ generation and validation tool.',
    lastUpdated: 'Last updated: December 2024',
    sections: {
      acceptance: {
        title: '1. Acceptance of Terms',
        content: 'By accessing and using <strong>GeradorCPF.com</strong>, you agree to comply with these Terms of Use and all applicable laws. If you disagree with any part, do not use the tool.',
      },
      purpose: {
        title: '2. Tool Purpose',
        content: 'This tool is exclusively intended for:',
        items: [
          '<strong>Software Development:</strong> Testing forms, validations, APIs and systems',
          '<strong>Education:</strong> Learning about Brazilian document validation algorithms',
          '<strong>QA and Testing:</strong> Generating test data for automated tests',
          '<strong>Demonstrations:</strong> Prototypes, mockups and technical presentations',
        ],
        note: 'NOT intended for production use, real registrations, financial transactions or any official purpose.',
      },
      license: {
        title: '3. License Grant',
        content: 'We grant you a <strong>non-exclusive, non-transferable, revocable</strong> license to use the tool for the permitted purposes above. The algorithm source code (Module 11) is public domain and can be used freely. The interface, design and site content are property of GeradorCPF.com.',
      },
      restrictions: {
        title: '4. Restrictions and Prohibitions',
        content: 'It is <strong>strictly prohibited</strong> to use this tool for:',
        items: [
          'Fraud, scams, false identity or any crime (Brazilian Penal Code Arts. 171, 297, 299, 304)',
          'Registrations in real systems, e-commerce sites, banks, government agencies',
          'Obtaining credit, social benefits, opening accounts or signing contracts',
          'Creating false documents or passing generated numbers as real',
          'Reverse engineering, decompilation or attempting to extract server code (except visible client-side code)',
          'Excessive automated use that degrades service (scraping, bots)',
          'Redistributing the tool as your own (except algorithm code)',
        ],
      },
      disclaimer: {
        title: '5. Disclaimer',
        content: 'The tool is provided <strong>"as is" (AS IS)</strong>, without warranties of any kind:',
        items: [
          '<strong>No availability guarantee:</strong> Site may become unavailable without notice',
          '<strong>No accuracy guarantee:</strong> Although algorithms are correct, we don\'t guarantee absence of bugs',
          '<strong>No fitness guarantee:</strong> We don\'t guarantee it meets your specific requirements',
          '<strong>Numbers are fictitious:</strong> Generated CPFs/CNPJs do NOT exist in Federal Revenue',
        ],
        note: 'We are not liable for direct, indirect, incidental, consequential or punitive damages arising from use or inability to use the tool.',
      },
      liability: {
        title: '6. Limitation of Liability',
        content: 'In no event shall GeradorCPF.com, its maintainers or contributors be liable for:',
        items: [
          'Damages from misuse of the tool for illicit purposes',
          'Data loss, lost profits or business interruption',
          'Issues from generated CPFs/CNPJs coincidentally matching real ones (minimal statistical probability)',
          'Third-party actions based on tool use',
        ],
        note: 'Your responsibility for use is exclusive and non-transferable.',
      },
      intellectualProperty: {
        title: '7. Intellectual Property',
        content: 'All site content (texts, design, interface, application code) is property of GeradorCPF.com or licensed. The <strong>validation algorithms (Module 11) are public domain</strong> and not our property. You may freely use the algorithms in your projects.',
      },
      links: {
        title: '8. Third-Party Links',
        content: 'Our site may contain links to external sites (Google Fonts, AdSense, official documentation). We do not control and are not responsible for content, policies or practices of these sites.',
      },
      termination: {
        title: '9. Termination',
        content: 'We may suspend or terminate your access to the tool at any time, without notice, for violation of these terms or any other reason. Disclaimer and limitation of liability provisions survive termination.',
      },
      governingLaw: {
        title: '10. Governing Law and Jurisdiction',
        content: 'These terms are governed by the laws of the <strong>Federative Republic of Brazil</strong>. Any dispute shall be resolved in the Courts of São Paulo/SP, with waiver of any other.',
      },
      contact: {
        title: '11. Contact',
        content: 'Questions about these terms? Contact us via our <a href="/en/contact" class="text-[#1a56a8] hover:underline">contact page</a>.',
      },
    },
  },

  // Contact Page
  contact: {
    title: 'Contact - GeradorCPF.com',
    description: 'Contact the GeradorCPF.com team. Questions, suggestions, bug reports, partnerships or legal matters. We\'ll respond as soon as possible.',
    heroTitle: 'Contact Us',
    heroSubtitle: 'Have questions, suggestions or need help? We\'re here to assist.',
    formTitle: 'Contact Form',
    form: {
      title: 'Contact Form',
      nameLabel: 'Name',
      namePlaceholder: 'Your name',
      emailLabel: 'Email',
      emailPlaceholder: 'your@email.com',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'Select a subject',
      subjectOptions: {
        general: 'General Question',
        bug: 'Report Bug/Error',
        suggestion: 'Suggestion',
        partnership: 'Partnership/Advertising',
        legal: 'Legal/LGPD Matter',
        other: 'Other',
      },
      subjectGeneral: 'General Question',
      subjectSupport: 'Technical Support',
      subjectBug: 'Report Bug/Error',
      subjectFeature: 'Feature Suggestion',
      subjectPrivacy: 'Legal/LGPD Matter',
      subjectBusiness: 'Partnership/Advertising',
      subjectOther: 'Other',
      messageLabel: 'Message',
      messagePlaceholder: 'Describe your question, suggestion or issue...',
      privacyConsent: 'I agree to the <a href="/en/privacy" class="text-[#1a56a8] hover:underline">Privacy Policy</a> and authorize the processing of my data for contact purposes.',
      submitBtn: 'Send Message',
      submitting: 'Sending...',
      success: 'Message sent successfully! We\'ll respond soon.',
      error: 'Error sending. Try again or email directly.',
      required: 'Required field',
      invalidEmail: 'Invalid email',
      note: 'The form will open your default email client. If it doesn\'t work, email directly to contato@geradorcpf.com',
    },
    infoTitle: 'Other Ways to Contact',
    info: {
      title: 'Other Ways to Contact',
      email: {
        label: 'Direct Email',
        value: 'contato@geradorcpf.com',
        description: 'For formal matters, LGPD, partnerships or data removal',
      },
      github: {
        label: 'GitHub Issues',
        value: 'github.com/geradorcpf/geradorcpf.com/issues',
        description: 'For technical bug reports or code improvement suggestions',
      },
      responseTime: {
        label: 'Response Time',
        value: 'Up to 48 business hours',
        description: 'We respond as quickly as possible',
      },
    },
    responseTitle: 'Response Time',
    responseContent: 'We commit to responding to all messages within <strong>48 business hours</strong>. For urgent or legal matters (LGPD), we prioritize response. If you don\'t receive a reply, check your spam folder or contact us directly via email.',
    faqTitle: 'Frequently Asked Questions',
    faq: {
      title: 'Quick Questions',
      items: [
        {
          q: 'Is the generated CPF from a real person?',
          a: 'No. They are fictitious numbers, mathematically valid but not registered with Federal Revenue.',
        },
        {
          q: 'Can I use in production?',
          a: 'Not recommended. Use only for testing and development. In production, use real data with consent.',
        },
        {
          q: 'Is my data collected?',
          a: 'No. Everything runs in your browser (client-side). We only save preferences and history in local localStorage.',
        },
        {
          q: 'How to report a bug?',
          a: 'Use the form above selecting "Report Bug" or open an issue on GitHub.',
        },
      ],
    },
    faqItems: [
      {
        question: 'Is the generated CPF from a real person?',
        answer: 'No. They are fictitious numbers, mathematically valid but not registered with Federal Revenue.',
      },
      {
        question: 'Can I use in production?',
        answer: 'Not recommended. Use only for testing and development. In production, use real data with consent.',
      },
      {
        question: 'Is my data collected?',
        answer: 'No. Everything runs in your browser (client-side). We only save preferences and history in local localStorage.',
      },
      {
        question: 'How to report a bug?',
        answer: 'Use the form above selecting "Report Bug" or open an issue on GitHub.',
      },
    ],
    quickLinksTitle: 'Useful Links',
    quickLinks: {
      privacy: 'Privacy Policy',
      privacyDesc: 'How we protect your data',
      terms: 'Terms of Use',
      termsDesc: 'Rules and conditions of use',
      about: 'About Us',
      aboutDesc: 'Our mission and values',
      home: 'Home Page',
      homeDesc: 'Back to generator',
    },
  },

  // About Us Page (structure for /en/about-us)
  aboutUs: {
    title: 'About Us - GeradorCPF.com',
    description: 'Learn about GeradorCPF.com: our mission, values, team and why we created the best free CPF/CNPJ generation and validation tool for Brazilian developers.',
    heroTitle: 'About GeradorCPF.com',
    heroSubtitle: 'Free, open-source, 100% client-side tool for Brazilian developers.',
    missionTitle: 'Our Mission',
    missionContent: 'Democratize access to quality tools for CPF/CNPJ generation and validation, eliminating the need for complex libraries, backends or registrations. We believe Brazilian developers deserve native, free tools that respect their privacy.',
    valuesTitle: 'Our Values',
    values: [
      {
        title: 'Privacy First',
        description: 'Zero data collection. Zero tracking. Everything runs in your browser. Your data never leaves your device.',
        icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />',
      },
      {
        title: 'Technical Quality',
        description: 'Correct algorithms (official Module 11), clean code, TypeScript, tests, PWA, accessibility.',
        icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />',
      },
      {
        title: 'Real Free',
        description: 'No paywall, no usage limits, no registration, no "premium plan". Free forever.',
        icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />',
      },
      {
        title: 'Focus on BR Developers',
        description: 'Made by Brazilians, for Brazilians. UF support, Matriz/Filial, native Portuguese.',
        icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />',
      },
      {
        title: 'Transparency',
        description: 'Open source, documented algorithms, no black boxes. You know exactly what runs.',
        icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />',
      },
      {
        title: 'Simplicity',
        description: 'Clean, fast, distraction-free interface. Generate, validate, copy. Done.',
        icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />',
      },
    ],
    historyTitle: 'Our Story',
    history: [
      {
        year: '2024 - Project Start',
        description: 'Identified the need for a Brazilian, free, and private tool for CPF/CNPJ generation.',
      },
      {
        year: '2024 - v1.0 Launch',
        description: 'First version with CPF/CNPJ generator, validator, local history, and UF/Matriz-Filial support.',
      },
      {
        year: '2024 - PWA & Offline',
        description: 'Added Service Worker for offline functionality and app installation.',
      },
      {
        year: '2024 - Internationalization',
        description: 'Full Portuguese and English support with native translations.',
      },
      {
        year: '2024 - Legal Pages',
        description: 'Added Privacy Policy, Terms of Use, Contact, and About Us with LGPD compliance.',
      },
    ],
    techTitle: 'Technologies Used',
    techStack: [
      { name: 'Astro', description: 'Modern Static Site Generator', icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />' },
      { name: 'Tailwind CSS', description: 'Utility-first responsive styling', icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17l.007-.007z" />' },
      { name: 'TypeScript', description: 'Static typing for robust code', icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />' },
      { name: 'Vite', description: 'Ultra-fast build', icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />' },
      { name: 'Service Workers', description: 'PWA for offline', icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />' },
      { name: 'localStorage', description: 'Local history', icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />' },
    ],
    teamTitle: 'Team',
    team: [
      { name: 'Brazilian Developers', role: 'Maintainers', bio: 'Passionate about creating useful tools for the developer community.', icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />' },
      { name: 'Open Source Community', role: 'Contributors', bio: 'Report bugs, suggest improvements, and submit Pull Requests.', icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />' },
      { name: 'You', role: 'User', bio: 'Your participation using, testing, and sharing makes the project grow.', icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />' },
    ],
    contributeTitle: 'How to Contribute',
    contributeContent: 'GeradorCPF.com is an open-source project maintained by the community. Your help makes a difference!',
    contributeGithub: 'View on GitHub',
    contributeContact: 'Contact Us',
    ctaTitle: 'Ready to Start?',
    ctaDescription: 'Generate and validate CPFs and CNPJs for free, no registration, 100% in your browser.',
    ctaButton: 'Go to Generator',
  },
};